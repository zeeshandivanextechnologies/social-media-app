import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';

const router = Router();

router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const rawImageUrls: string[] = Array.isArray(req.body?.imageUrls)
      ? req.body.imageUrls.map((u: unknown) => String(u || '').trim()).filter(Boolean)
      : [];
    const singleImageUrl = String(req.body?.imageUrl || '').trim();
    const imageUrls =
      rawImageUrls.length > 0
        ? rawImageUrls.slice(0, 10)
        : singleImageUrl
        ? [singleImageUrl]
        : [];
    const caption = String(req.body?.caption || '').trim();
    const location = String(req.body?.location || '').trim();
    const type = req.body?.type === 'draft' ? 'draft' : 'post';

    if (!email) {
      res.status(401).json({
        success: false,
        message: 'Please sign in to create a post.',
      });
      return;
    }

    if (imageUrls.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Please select at least one image before publishing.',
      });
      return;
    }

    const storedImageUrl =
      imageUrls.length > 1 ? JSON.stringify(imageUrls) : imageUrls[0];

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User account not found.',
      });
      return;
    }

    const post = await prisma.post.create({
      data: {
        authorId: user.id,
        imageUrl: storedImageUrl,
        caption: caption || null,
        location: location || null,
        type,
      },
    });

    res.status(201).json({
      success: true,
      message: type === 'draft' ? 'Draft saved!' : 'Post published!',
      data: {
        post: {
          ...post,
          imageUrl: imageUrls[0],
          imageUrls,
        },
      },
    });
  } catch (err) {
    next(err);
  }
});

function parsePostImages(raw: string): string[] {
  if (!raw) return [];
  if (raw.startsWith('[')) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((u): u is string => typeof u === 'string' && u.length > 0);
      }
    } catch {
      // Fallback to single image
    }
  }
  return [raw];
}

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    const filterType = String(req.query.type || 'post').trim().toLowerCase();
    const currentUser = email
      ? await prisma.user.findUnique({
          where: { email },
          select: { id: true },
        })
      : null;

    const posts = await prisma.post.findMany({
      where:
        filterType === 'draft'
          ? {
              type: 'draft',
              ...(currentUser ? { authorId: currentUser.id } : {}),
            }
          : { type: 'post' },
      orderBy: { createdAt: 'desc' },
      take: 30,
    });

    const postIds = posts.map((p) => p.id);
    const authorIds = Array.from(new Set(posts.map((p) => p.authorId)));

    const [authors, likesRows, commentRows] = await Promise.all([
      authorIds.length > 0
        ? prisma.user.findMany({
            where: { id: { in: authorIds } },
            select: {
              id: true,
              fullName: true,
              username: true,
              avatarUrl: true,
              isVerified: true,
            },
          })
        : Promise.resolve([]),
      postIds.length > 0
        ? prisma.postLike.findMany({
            where: { postId: { in: postIds } },
            select: { postId: true, userId: true },
          })
        : Promise.resolve([]),
      postIds.length > 0
        ? prisma.postComment.findMany({
            where: { postId: { in: postIds } },
            select: { postId: true },
          })
        : Promise.resolve([]),
    ]);

    const authorMap = new Map(authors.map((u) => [u.id, u]));
    const likeCountMap = new Map<string, number>();
    const commentCountMap = new Map<string, number>();
    const likedByMe = new Set<string>();

    for (const row of likesRows) {
      likeCountMap.set(row.postId, (likeCountMap.get(row.postId) || 0) + 1);
      if (currentUser && row.userId === currentUser.id) {
        likedByMe.add(row.postId);
      }
    }
    for (const row of commentRows) {
      commentCountMap.set(row.postId, (commentCountMap.get(row.postId) || 0) + 1);
    }

    const enriched = posts.map((p) => {
      const imageUrls = parsePostImages(p.imageUrl);
      return {
        ...p,
        imageUrl: imageUrls[0] || p.imageUrl,
        imageUrls,
        likesCount: likeCountMap.get(p.id) || 0,
        commentsCount: commentCountMap.get(p.id) || 0,
        isLiked: likedByMe.has(p.id),
        author: authorMap.get(p.authorId) || null,
      };
    });

    res.status(200).json({
      success: true,
      data: { posts: enriched },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/:id/like', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const postId = String(req.params.id || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();

    if (!email) {
      res.status(401).json({
        success: false,
        message: 'Please sign in to like posts.',
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User account not found.',
      });
      return;
    }

    const existing = await prisma.postLike.findUnique({
      where: {
        postId_userId: {
          postId,
          userId: user.id,
        },
      },
    });

    let isLiked: boolean;
    if (existing) {
      await prisma.postLike.delete({ where: { id: existing.id } });
      isLiked = false;
    } else {
      await prisma.postLike.create({
        data: { postId, userId: user.id },
      });
      isLiked = true;
    }

    const likesCount = await prisma.postLike.count({ where: { postId } });
    res.status(200).json({
      success: true,
      data: { isLiked, likesCount },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id/comments', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const postId = String(req.params.id || '').trim();
    const email = String(req.query.email || '').trim().toLowerCase();
    const currentUser = email
      ? await prisma.user.findUnique({
          where: { email },
          select: { id: true },
        })
      : null;

    const comments = await prisma.postComment.findMany({
      where: { postId },
      orderBy: { createdAt: 'desc' },
    });

    const commentIds = comments.map((c) => c.id);
    const userIds = Array.from(new Set(comments.map((c) => c.userId)));

    const [users, likeRows] = await Promise.all([
      userIds.length > 0
        ? prisma.user.findMany({
            where: { id: { in: userIds } },
            select: {
              id: true,
              fullName: true,
              username: true,
              avatarUrl: true,
            },
          })
        : Promise.resolve([]),
      commentIds.length > 0
        ? prisma.postCommentLike.findMany({
            where: { commentId: { in: commentIds } },
            select: { commentId: true, userId: true },
          })
        : Promise.resolve([]),
    ]);

    const userMap = new Map(users.map((u) => [u.id, u]));
    const likeCountMap = new Map<string, number>();
    const likedByMe = new Set<string>();

    for (const row of likeRows) {
      likeCountMap.set(row.commentId, (likeCountMap.get(row.commentId) || 0) + 1);
      if (currentUser && row.userId === currentUser.id) {
        likedByMe.add(row.commentId);
      }
    }

    const enriched = comments.map((c) => ({
      ...c,
      likesCount: likeCountMap.get(c.id) || 0,
      isLiked: likedByMe.has(c.id),
      author: userMap.get(c.userId) || null,
    }));

    res.status(200).json({
      success: true,
      data: { comments: enriched },
    });
  } catch (err) {
    next(err);
  }
});

router.post(
  '/comments/:commentId/like',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const commentId = String(req.params.commentId || '').trim();
      const email = String(req.body?.email || '').trim().toLowerCase();

      if (!email) {
        res.status(401).json({
          success: false,
          message: 'Please sign in to like comments.',
        });
        return;
      }

      const user = await prisma.user.findUnique({
        where: { email },
        select: { id: true },
      });

      if (!user) {
        res.status(404).json({
          success: false,
          message: 'User account not found.',
        });
        return;
      }

      const existing = await prisma.postCommentLike.findUnique({
        where: {
          commentId_userId: {
            commentId,
            userId: user.id,
          },
        },
      });

      let isLiked: boolean;
      if (existing) {
        await prisma.postCommentLike.delete({ where: { id: existing.id } });
        isLiked = false;
      } else {
        await prisma.postCommentLike.create({
          data: { commentId, userId: user.id },
        });
        isLiked = true;
      }

      const likesCount = await prisma.postCommentLike.count({
        where: { commentId },
      });
      res.status(200).json({
        success: true,
        data: { isLiked, likesCount },
      });
    } catch (err) {
      next(err);
    }
  }
);

router.post('/:id/comments', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const postId = String(req.params.id || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const text = String(req.body?.text || '').trim();

    if (!email) {
      res.status(401).json({
        success: false,
        message: 'Please sign in to comment.',
      });
      return;
    }

    if (!text) {
      res.status(400).json({
        success: false,
        message: 'Comment cannot be empty.',
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        fullName: true,
        username: true,
        avatarUrl: true,
      },
    });

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User account not found.',
      });
      return;
    }

    const created = await prisma.postComment.create({
      data: {
        postId,
        userId: user.id,
        text,
      },
    });

    const commentsCount = await prisma.postComment.count({ where: { postId } });

    res.status(201).json({
      success: true,
      data: {
        comment: {
          ...created,
          author: user,
        },
        commentsCount,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/comments-notifications', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    if (!email) {
      res.status(200).json({ success: true, data: { items: [] } });
      return;
    }
    const me = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (!me) {
      res.status(200).json({ success: true, data: { items: [] } });
      return;
    }
    const myPosts = await prisma.post.findMany({
      where: { authorId: me.id },
      select: { id: true, imageUrl: true, type: true },
    });
    if (myPosts.length === 0) {
      res.status(200).json({ success: true, data: { items: [] } });
      return;
    }
    const postMap = new Map(myPosts.map((p) => [p.id, p]));
    const comments = await prisma.postComment.findMany({
      where: {
        postId: { in: myPosts.map((p) => p.id) },
        userId: { not: me.id },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    const userIds = Array.from(new Set(comments.map((c) => c.userId)));
    const users =
      userIds.length > 0
        ? await prisma.user.findMany({
            where: { id: { in: userIds } },
            select: { id: true, username: true, fullName: true, avatarUrl: true },
          })
        : [];
    const userMap = new Map(users.map((u) => [u.id, u]));

    const myLikes =
      comments.length > 0
        ? await prisma.postCommentLike.findMany({
            where: {
              commentId: { in: comments.map((c) => c.id) },
              userId: me.id,
            },
            select: { commentId: true },
          })
        : [];
    const likedSet = new Set(myLikes.map((l) => l.commentId));

    const items = comments.map((c) => {
      const p = postMap.get(c.postId);
      const u = userMap.get(c.userId);
      return {
        id: c.id,
        postId: c.postId,
        postType: p?.type || 'post',
        text: c.text,
        imageUrl: p?.imageUrl || '',
        createdAt: c.createdAt,
        isLiked: likedSet.has(c.id),
        actor: {
          id: u?.id || c.userId,
          username: u?.username || u?.fullName || 'user',
          avatarUrl: u?.avatarUrl || null,
        },
      };
    });

    res.status(200).json({ success: true, data: { items } });
  } catch (err) {
    next(err);
  }
});

router.get('/likes-notifications', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    if (!email) {
      res.status(200).json({ success: true, data: { items: [] } });
      return;
    }
    const me = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (!me) {
      res.status(200).json({ success: true, data: { items: [] } });
      return;
    }
    const myPosts = await prisma.post.findMany({
      where: { authorId: me.id },
      select: { id: true, imageUrl: true, type: true },
    });
    if (myPosts.length === 0) {
      res.status(200).json({ success: true, data: { items: [] } });
      return;
    }
    const postMap = new Map(myPosts.map((p) => [p.id, p]));
    const likes = await prisma.postLike.findMany({
      where: {
        postId: { in: myPosts.map((p) => p.id) },
        userId: { not: me.id },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    const myComments = await prisma.postComment.findMany({
      where: { userId: me.id },
      select: { id: true, postId: true, text: true },
    });
    const commentMap = new Map(myComments.map((c) => [c.id, c]));
    const commentLikes =
      myComments.length > 0
        ? await prisma.postCommentLike.findMany({
            where: {
              commentId: { in: myComments.map((c) => c.id) },
              userId: { not: me.id },
            },
            orderBy: { createdAt: 'desc' },
            take: 30,
          })
        : [];
    const commentPostIds = Array.from(new Set(myComments.map((c) => c.postId)));
    const commentPosts =
      commentPostIds.length > 0
        ? await prisma.post.findMany({
            where: { id: { in: commentPostIds } },
            select: { id: true, imageUrl: true, type: true },
          })
        : [];
    const commentPostMap = new Map(commentPosts.map((p) => [p.id, p]));

    const userIds = Array.from(
      new Set([...likes.map((l) => l.userId), ...commentLikes.map((l) => l.userId)])
    );
    const users =
      userIds.length > 0
        ? await prisma.user.findMany({
            where: { id: { in: userIds } },
            select: { id: true, username: true, fullName: true, avatarUrl: true },
          })
        : [];
    const userMap = new Map(users.map((u) => [u.id, u]));

    const postLikeItems = likes.map((l) => {
      const p = postMap.get(l.postId);
      const u = userMap.get(l.userId);
      return {
        id: l.id,
        kind: 'post' as const,
        postId: l.postId,
        postType: p?.type || 'post',
        commentText: null as string | null,
        imageUrl: p?.imageUrl || '',
        createdAt: l.createdAt,
        actor: {
          id: u?.id || l.userId,
          username: u?.username || u?.fullName || 'user',
          avatarUrl: u?.avatarUrl || null,
        },
      };
    });

    const commentLikeItems = commentLikes.map((l) => {
      const c = commentMap.get(l.commentId);
      const p = c ? commentPostMap.get(c.postId) : undefined;
      const u = userMap.get(l.userId);
      return {
        id: `c_${l.id}`,
        kind: 'comment' as const,
        postId: c?.postId || '',
        postType: p?.type || 'post',
        commentText: c?.text || '',
        imageUrl: p?.imageUrl || '',
        createdAt: l.createdAt,
        actor: {
          id: u?.id || l.userId,
          username: u?.username || u?.fullName || 'user',
          avatarUrl: u?.avatarUrl || null,
        },
      };
    });

    const items = [...postLikeItems, ...commentLikeItems].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    res.status(200).json({ success: true, data: { items } });
  } catch (err) {
    next(err);
  }
});

router.get('/saved', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    if (!email) {
      res.status(200).json({ success: true, data: { postIds: [] } });
      return;
    }
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) {
      res.status(200).json({ success: true, data: { postIds: [] } });
      return;
    }
    const rows = await prisma.savedPost.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({
      success: true,
      data: { postIds: rows.map((r) => r.postId) },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/saved', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const postId = String(req.body?.postId || '').trim();
    if (!email || !postId) {
      res.status(400).json({ success: false, message: 'email and postId are required.' });
      return;
    }
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found.' });
      return;
    }
    await prisma.savedPost.upsert({
      where: { userId_postId: { userId: user.id, postId } },
      update: {},
      create: { userId: user.id, postId },
    });
    res.status(200).json({ success: true, data: { isSaved: true } });
  } catch (err) {
    next(err);
  }
});

router.delete('/saved', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.body?.email || req.query.email || '').trim().toLowerCase();
    const postId = String(req.body?.postId || req.query.postId || '').trim();
    if (!email || !postId) {
      res.status(400).json({ success: false, message: 'email and postId are required.' });
      return;
    }
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found.' });
      return;
    }
    await prisma.savedPost.deleteMany({ where: { userId: user.id, postId } });
    res.status(200).json({ success: true, data: { isSaved: false } });
  } catch (err) {
    next(err);
  }
});

router.get('/saved-audio', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    const audioKey = String(req.query.audioKey || '').trim();
    if (!email) {
      res.status(200).json({ success: true, data: { items: [], isSaved: false } });
      return;
    }
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) {
      res.status(200).json({ success: true, data: { items: [], isSaved: false } });
      return;
    }
    if (audioKey) {
      const existing = await prisma.savedAudio.findUnique({
        where: { userId_audioKey: { userId: user.id, audioKey } },
      });
      res.status(200).json({
        success: true,
        data: { isSaved: Boolean(existing), item: existing },
      });
      return;
    }
    const items = await prisma.savedAudio.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ success: true, data: { items } });
  } catch (err) {
    next(err);
  }
});

router.post('/saved-audio', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const audioKey = String(req.body?.audioKey || '').trim();
    const title = String(req.body?.title || 'Original Audio').trim();
    const artistName = String(req.body?.artistName || 'creator').trim();
    const coverUri = req.body?.coverUri ? String(req.body.coverUri) : null;
    const duration = req.body?.duration ? String(req.body.duration) : null;
    const folders = Array.isArray(req.body?.folders) ? req.body.folders : ['all'];

    if (!email || !audioKey) {
      res.status(400).json({ success: false, message: 'email and audioKey are required.' });
      return;
    }
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found.' });
      return;
    }
    const item = await prisma.savedAudio.upsert({
      where: { userId_audioKey: { userId: user.id, audioKey } },
      update: { title, artistName, coverUri, duration, foldersJson: JSON.stringify(folders) },
      create: {
        userId: user.id,
        audioKey,
        title,
        artistName,
        coverUri,
        duration,
        foldersJson: JSON.stringify(folders),
      },
    });
    res.status(200).json({ success: true, data: { item, isSaved: true } });
  } catch (err) {
    next(err);
  }
});

router.delete('/saved-audio', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = String(req.body?.email || req.query.email || '').trim().toLowerCase();
    const audioKey = String(req.body?.audioKey || req.query.audioKey || '').trim();
    if (!email || !audioKey) {
      res.status(400).json({ success: false, message: 'email and audioKey are required.' });
      return;
    }
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found.' });
      return;
    }
    await prisma.savedAudio.deleteMany({ where: { userId: user.id, audioKey } });
    res.status(200).json({ success: true, data: { isSaved: false } });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id || '').trim();
    if (!id) {
      res.status(400).json({ success: false, message: 'Post ID is required.' });
      return;
    }

    await prisma.post.delete({ where: { id } });
    res.status(200).json({
      success: true,
      message: 'Draft deleted.',
    });
  } catch (err) {
    next(err);
  }
});

export default router;
