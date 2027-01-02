import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Compass, Film, Home, Plus, User } from 'lucide-react-native';
import { getAuthSession } from '../services/authSession';
import HomeScreen from '../screens/HomeScreen';
import FollowingFeedScreen from '../screens/feed/FollowingFeedScreen';
import SuggestedCreatorsScreen from '../screens/feed/SuggestedCreatorsScreen';
import TrendingPostsScreen from '../screens/feed/TrendingPostsScreen';
import FeedPreferencesScreen from '../screens/feed/FeedPreferencesScreen';
import FeedStatesScreen from '../screens/feed/FeedStatesScreen';
import ForYouFeedScreen from '../screens/feed/ForYouFeedScreen';
import LatestFeedScreen from '../screens/feed/LatestFeedScreen';
import LikedPostsScreen from '../screens/feed/LikedPostsScreen';
import RecentlyViewedScreen from '../screens/feed/RecentlyViewedScreen';
import SavedPostsScreen from '../screens/feed/SavedPostsScreen';
import CreatePostScreen from '../screens/posts/CreatePostScreen';
import EditMediaScreen from '../screens/posts/EditMediaScreen';
import TagPeopleScreen from '../screens/posts/TagPeopleScreen';
import PostDetailScreen from '../screens/posts/PostDetailScreen';
import EditPostScreen from '../screens/posts/EditPostScreen';
import PostInsightsScreen from '../screens/posts/PostInsightsScreen';
import ReportPostScreen from '../screens/posts/ReportPostScreen';
import ArchivedPostsScreen from '../screens/posts/ArchivedPostsScreen';
import RecentlyDeletedScreen from '../screens/posts/RecentlyDeletedScreen';
import TaggedPostsScreen from '../screens/posts/TaggedPostsScreen';
import PostAudienceScreen from '../screens/posts/PostAudienceScreen';
import SchedulePostScreen from '../screens/posts/SchedulePostScreen';
import DraftPreviewScreen from '../screens/posts/DraftPreviewScreen';
import CommentsScreen from '../screens/posts/CommentsScreen';
import SharePostScreen from '../screens/posts/SharePostScreen';
import DraftsQueueScreen from '../screens/posts/DraftsQueueScreen';
import StoryViewerScreen from '../screens/stories/StoryViewerScreen';
import CreateStoryScreen from '../screens/stories/CreateStoryScreen';
import StoryInsightsScreen from '../screens/stories/StoryInsightsScreen';
import StoryPrivacyScreen from '../screens/stories/StoryPrivacyScreen';
import StoryReplyScreen from '../screens/stories/StoryReplyScreen';
import StoryReactionScreen from '../screens/stories/StoryReactionScreen';
import CreateHighlightScreen from '../screens/stories/CreateHighlightScreen';
import EditHighlightScreen from '../screens/stories/EditHighlightScreen';
import HideStoryFromScreen from '../screens/stories/HideStoryFromScreen';
import StoryMusicScreen from '../screens/stories/StoryMusicScreen';
import StoryLinkSettingsScreen from '../screens/stories/StoryLinkSettingsScreen';
import ReelsFeedScreen from '../screens/reels/ReelsFeedScreen';
import RecordReelScreen from '../screens/reels/RecordReelScreen';
import ReelTimelineEditorScreen from '../screens/reels/ReelTimelineEditorScreen';
import AudioScreen from '../screens/reels/AudioScreen';
import PublishReelScreen from '../screens/reels/PublishReelScreen';
import ReelCommentsScreen from '../screens/reels/ReelCommentsScreen';
import ReelDetailScreen from '../screens/reels/ReelDetailScreen';
import OriginalAudioScreen from '../screens/reels/OriginalAudioScreen';
import SaveAudioScreen from '../screens/reels/SaveAudioScreen';
import SavedAudioScreen from '../screens/reels/SavedAudioScreen';
import SavedReelsScreen from '../screens/reels/SavedReelsScreen';
import SavedVideosScreen from '../screens/reels/SavedVideosScreen';
import MyCollectionsScreen from '../screens/profile/MyCollectionsScreen';
import EditCollectionScreen from '../screens/profile/EditCollectionScreen';
import CollectionDetailScreen from '../screens/profile/CollectionDetailScreen';
import CommunitiesScreen from '../screens/social/CommunitiesScreen';
import CommunityDetailScreen from '../screens/social/CommunityDetailScreen';
import CreateCommunityScreen from '../screens/social/CreateCommunityScreen';
import CommunityRulesScreen from '../screens/social/CommunityRulesScreen';
import CommunityMembersScreen from '../screens/social/CommunityMembersScreen';
import CommunityAdminScreen from '../screens/social/CommunityAdminScreen';
import CommunityRequestsScreen from '../screens/social/CommunityRequestsScreen';
import CommunitySettingsScreen from '../screens/social/CommunitySettingsScreen';
import CommunityFeedScreen from '../screens/social/CommunityFeedScreen';
import CommunityInviteScreen from '../screens/social/CommunityInviteScreen';
import EventsScreen from '../screens/social/EventsScreen';
import EventDetailScreen from '../screens/social/EventDetailScreen';
import CreateEventScreen from '../screens/social/CreateEventScreen';
import EventParticipantsScreen from '../screens/social/EventParticipantsScreen';
import EventRemindersScreen from '../screens/social/EventRemindersScreen';
import CreatePollScreen from '../screens/social/CreatePollScreen';
import PollResultsScreen from '../screens/social/PollResultsScreen';
import RemixReelScreen from '../screens/reels/RemixReelScreen';
import ReelDraftsScreen from '../screens/reels/ReelDraftsScreen';
import SelectCoverScreen from '../screens/reels/SelectCoverScreen';
import ReelAudienceScreen from '../screens/reels/ReelAudienceScreen';
import ReelInsightsScreen from '../screens/reels/ReelInsightsScreen';
import TemplatesEffectsScreen from '../screens/reels/TemplatesEffectsScreen';
import ChatInboxScreen from '../screens/chat/ChatInboxScreen';
import MessageRequestsScreen from '../screens/chat/MessageRequestsScreen';
import DirectChatScreen from '../screens/chat/DirectChatScreen';
import GroupChatScreen from '../screens/chat/GroupChatScreen';
import GroupChatDetailsScreen from '../screens/chat/GroupChatDetailsScreen';
import AddGroupMembersScreen from '../screens/chat/AddGroupMembersScreen';
import GroupAdminSettingsScreen from '../screens/chat/GroupAdminSettingsScreen';
import SharedMediaScreen from '../screens/chat/SharedMediaScreen';
import PinnedMessagesScreen from '../screens/chat/PinnedMessagesScreen';
import MessageSearchScreen from '../screens/chat/MessageSearchScreen';
import DisappearingMessagesScreen from '../screens/chat/DisappearingMessagesScreen';
import ChatWallpaperScreen from '../screens/chat/ChatWallpaperScreen';
import ChatBackupScreen from '../screens/chat/ChatBackupScreen';
import NewMessageScreen from '../screens/chat/NewMessageScreen';
import CreateGroupScreen from '../screens/chat/CreateGroupScreen';
import ChatInfoScreen from '../screens/chat/ChatInfoScreen';
import VoiceAttachmentSheetScreen from '../screens/chat/VoiceAttachmentSheetScreen';
import CallHistoryScreen from '../screens/calls/CallHistoryScreen';
import ActiveAudioCallScreen from '../screens/calls/ActiveAudioCallScreen';
import ActiveVideoCallScreen from '../screens/calls/ActiveVideoCallScreen';
import IncomingCallScreen from '../screens/calls/IncomingCallScreen';
import CallSettingsScreen from '../screens/calls/CallSettingsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import OtherUserProfileScreen from '../screens/profile/OtherUserProfileScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import FollowersFollowingScreen from '../screens/profile/FollowersFollowingScreen';
import ShareQrProfileScreen from '../screens/profile/ShareQrProfileScreen';
import CreatorDashboardScreen from '../screens/profile/CreatorDashboardScreen';
import CreatorAnalyticsScreen from '../screens/profile/CreatorAnalyticsScreen';
import AudienceInsightsScreen from '../screens/profile/AudienceInsightsScreen';
import ContentPerformanceScreen from '../screens/profile/ContentPerformanceScreen';
import EarningsDashboardScreen from '../screens/profile/EarningsDashboardScreen';
import CreatorWalletScreen from '../screens/profile/CreatorWalletScreen';
import TransactionHistoryScreen from '../screens/profile/TransactionHistoryScreen';
import PayoutSettingsScreen from '../screens/profile/PayoutSettingsScreen';
import BankAccountDetailsScreen from '../screens/profile/BankAccountDetailsScreen';
import SubscriptionPlansScreen from '../screens/profile/SubscriptionPlansScreen';
import SubscribersScreen from '../screens/profile/SubscribersScreen';
import ExclusiveContentScreen from '../screens/profile/ExclusiveContentScreen';
import BrandCollabsScreen from '../screens/profile/BrandCollabsScreen';
import PartnershipRequestsScreen from '../screens/profile/PartnershipRequestsScreen';
import AdManagerScreen from '../screens/profile/AdManagerScreen';
import BoostPostScreen from '../screens/profile/BoostPostScreen';
import CampaignResultsScreen from '../screens/profile/CampaignResultsScreen';
import EligibilityStatusScreen from '../screens/profile/EligibilityStatusScreen';
import LivePreviewScreen from '../screens/social/LivePreviewScreen';
import GoLiveSettingsScreen from '../screens/social/GoLiveSettingsScreen';
import LiveAudienceScreen from '../screens/social/LiveAudienceScreen';
import LiveCommentsScreen from '../screens/social/LiveCommentsScreen';
import LiveModeratorsScreen from '../screens/social/LiveModeratorsScreen';
import AddGuestScreen from '../screens/social/AddGuestScreen';
import LiveGiftsScreen from '../screens/social/LiveGiftsScreen';
import LiveGiftsHistoryScreen from '../screens/social/LiveGiftsHistoryScreen';
import LiveReportScreen from '../screens/social/LiveReportScreen';
import LiveReplayScreen from '../screens/social/LiveReplayScreen';
import LiveAnalyticsScreen from '../screens/social/LiveAnalyticsScreen';
import LiveModerationSettingsScreen from '../screens/social/LiveModerationSettingsScreen';
import ArchiveScreen from '../screens/profile/ArchiveScreen';
import AudienceListsScreen from '../screens/profile/AudienceListsScreen';
import NotificationsScreen from '../screens/social/NotificationsScreen';
import LikesNotificationsScreen from '../screens/social/LikesNotificationsScreen';
import CommentsNotificationsScreen from '../screens/social/CommentsNotificationsScreen';
import NewFollowersScreen from '../screens/social/NewFollowersScreen';
import MentionsNotificationsScreen from '../screens/social/MentionsNotificationsScreen';
import BirthdaysScreen from '../screens/social/BirthdaysScreen';
import LiveAlertsScreen from '../screens/social/LiveAlertsScreen';
import PushNotificationSettingsScreen from '../screens/settings/PushNotificationSettingsScreen';
import EmailNotificationSettingsScreen from '../screens/settings/EmailNotificationSettingsScreen';
import InAppAlertsScreen from '../screens/settings/InAppAlertsScreen';
import LoginActivityScreen from '../screens/settings/LoginActivityScreen';
import DeviceManagementScreen from '../screens/settings/DeviceManagementScreen';
import LoginAlertsScreen from '../screens/settings/LoginAlertsScreen';
import PrivacyCheckupScreen from '../screens/settings/PrivacyCheckupScreen';
import WhoCanTagMeScreen from '../screens/settings/WhoCanTagMeScreen';
import WhoCanMentionMeScreen from '../screens/settings/WhoCanMentionMeScreen';
import WhoCanMessageMeScreen from '../screens/settings/WhoCanMessageMeScreen';
import CommentControlsScreen from '../screens/settings/CommentControlsScreen';
import SensitiveContentScreen from '../screens/settings/SensitiveContentScreen';
import ReportHistoryScreen from '../screens/settings/ReportHistoryScreen';
import AppealSubmittedScreen from '../screens/settings/AppealSubmittedScreen';
import CommunityGuidelinesScreen from '../screens/settings/CommunityGuidelinesScreen';
import TermsConditionsScreen from '../screens/settings/TermsConditionsScreen';
import PrivacyPolicyScreen from '../screens/settings/PrivacyPolicyScreen';
import HelpCenterScreen from '../screens/settings/HelpCenterScreen';
import ContactSupportScreen from '../screens/settings/ContactSupportScreen';
import FaqScreen from '../screens/settings/FaqScreen';
import CreateSupportTicketScreen from '../screens/settings/CreateSupportTicketScreen';
import MySupportTicketsScreen from '../screens/settings/MySupportTicketsScreen';
import SupportTicketDetailScreen from '../screens/settings/SupportTicketDetailScreen';
import FeedbackScreen from '../screens/settings/FeedbackScreen';
import ReportProblemScreen from '../screens/settings/ReportProblemScreen';
import BugReportScreen from '../screens/settings/BugReportScreen';
import FeatureRequestScreen from '../screens/settings/FeatureRequestScreen';
import AppVersionScreen from '../screens/settings/AppVersionScreen';
import AppLanguageScreen from '../screens/settings/AppLanguageScreen';
import ThemeSelectionScreen from '../screens/settings/ThemeSelectionScreen';
import DataSaverScreen from '../screens/settings/DataSaverScreen';
import MediaAutoDownloadScreen from '../screens/settings/MediaAutoDownloadScreen';
import UploadQualityScreen from '../screens/settings/UploadQualityScreen';
import AccessibilitySettingsScreen from '../screens/settings/AccessibilitySettingsScreen';
import FontSizeSettingsScreen from '../screens/settings/FontSizeSettingsScreen';
import StorageManagementScreen from '../screens/settings/StorageManagementScreen';
import CacheManagementScreen from '../screens/settings/CacheManagementScreen';
import LocationPermissionsScreen from '../screens/settings/LocationPermissionsScreen';
import MicrophonePermissionsScreen from '../screens/settings/MicrophonePermissionsScreen';
import CameraPermissionsScreen from '../screens/settings/CameraPermissionsScreen';
import ContactsSyncScreen from '../screens/settings/ContactsSyncScreen';
import CalendarSyncScreen from '../screens/settings/CalendarSyncScreen';
import AboutAppScreen from '../screens/settings/AboutAppScreen';
import WhatsNewScreen from '../screens/settings/WhatsNewScreen';
import RateAppScreen from '../screens/settings/RateAppScreen';
import ShareAppScreen from '../screens/settings/ShareAppScreen';
import ExploreSearchScreen from '../screens/social/ExploreSearchScreen';
import ActiveSearchScreen from '../screens/search/ActiveSearchScreen';
import SearchResultsScreen from '../screens/search/SearchResultsScreen';
import HashtagDetailScreen from '../screens/search/HashtagDetailScreen';
import LocationExploreScreen from '../screens/search/LocationExploreScreen';
import TrendingCuratedScreen from '../screens/search/TrendingCuratedScreen';
import VisualAudioSearchScreen from '../screens/search/VisualAudioSearchScreen';
import SearchFiltersScreen from '../screens/search/SearchFiltersScreen';
import SearchStatesScreen from '../screens/search/SearchStatesScreen';
import TrendingHashtagsScreen from '../screens/search/TrendingHashtagsScreen';
import TrendingReelsScreen from '../screens/search/TrendingReelsScreen';
import TrendingCreatorsScreen from '../screens/search/TrendingCreatorsScreen';
import SearchPeopleResultsScreen from '../screens/search/SearchPeopleResultsScreen';
import SearchPostsResultsScreen from '../screens/search/SearchPostsResultsScreen';
import SearchHashtagsResultsScreen from '../screens/search/SearchHashtagsResultsScreen';
import SearchAudioResultsScreen from '../screens/search/SearchAudioResultsScreen';
import SearchPlacesResultsScreen from '../screens/search/SearchPlacesResultsScreen';
import LocationDetailScreen from '../screens/search/LocationDetailScreen';
import SettingsHubScreen from '../screens/settings/SettingsHubScreen';
import AccountCenterScreen from '../screens/settings/AccountCenterScreen';
import PrivacyControlsScreen from '../screens/settings/PrivacyControlsScreen';
import SecuritySessionsScreen from '../screens/settings/SecuritySessionsScreen';
import BlockedRestrictedScreen from '../screens/settings/BlockedRestrictedScreen';
import NotificationPreferencesScreen from '../screens/settings/NotificationPreferencesScreen';
import AppearanceLanguageScreen from '../screens/settings/AppearanceLanguageScreen';
import DataStorageScreen from '../screens/settings/DataStorageScreen';
import VideoQualityScreen from '../screens/settings/VideoQualityScreen';
import PlaybackSettingsScreen from '../screens/settings/PlaybackSettingsScreen';
import HiddenWordsScreen from '../screens/settings/HiddenWordsScreen';
import HelpAccountStatusScreen from '../screens/settings/HelpAccountStatusScreen';
import ChangeUsernameScreen from '../screens/account/ChangeUsernameScreen';
import VerifyEmailScreen from '../screens/account/VerifyEmailScreen';
import ChangeMobileScreen from '../screens/account/ChangeMobileScreen';
import VerifyMobileOtpScreen from '../screens/account/VerifyMobileOtpScreen';
import ChangePasswordScreen from '../screens/account/ChangePasswordScreen';
import DeactivateAccountScreen from '../screens/account/DeactivateAccountScreen';
import DeleteAccountScreen from '../screens/account/DeleteAccountScreen';
import DownloadDataScreen from '../screens/account/DownloadDataScreen';
import ConnectedAccountsScreen from '../screens/account/ConnectedAccountsScreen';
import ProfileVisitorsScreen from '../screens/profile/ProfileVisitorsScreen';
import ChangeEmailScreen from '../screens/account/ChangeEmailScreen';
import MutualFriendsScreen from '../screens/social/MutualFriendsScreen';
import FollowRequestsScreen from '../screens/social/FollowRequestsScreen';
import PeopleYouMayKnowScreen from '../screens/social/PeopleYouMayKnowScreen';
import FavoritesScreen from '../screens/social/FavoritesScreen';
import SplashScreen from '../screens/auth/SplashScreen';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import VerifyOtpScreen from '../screens/auth/VerifyOtpScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import ResetPasswordScreen from '../screens/auth/ResetPasswordScreen';
import CreateUsernameScreen from '../screens/auth/CreateUsernameScreen';
import CompleteProfileScreen from '../screens/auth/CompleteProfileScreen';
import SelectInterestsScreen from '../screens/auth/SelectInterestsScreen';
import FindFriendsScreen from '../screens/auth/FindFriendsScreen';
import AppPermissionsScreen from '../screens/auth/AppPermissionsScreen';
import TwoFactorTermsScreen from '../screens/auth/TwoFactorTermsScreen';
import { colors } from '../theme';

const Tab = createBottomTabNavigator();

function MainTabs({
  onSeeAllCreators,
  onOpenProfile,
  onOpenMessages,
  onOpenNotifications,
  onOpenSearch,
  onEditProfile,
  onShareProfile,
  onOpenFollowers,
  onOpenFollowing,
  onOpenStory,
  onCreateStory,
  onOpenInsights,
  onOpenMenu,
  onOpenReelCamera,
  onOpenAudio,
  onOpenReelComments,
  onOpenComments,
  onOpenShare,
  onEditMedia,
  onTagPeople,
  onSaveDraft,
  onViewPost,
  onOpenTrendingCurated,
  initialTab,
}: {
  onSeeAllCreators: () => void;
  onOpenProfile: () => void;
  onOpenMessages: () => void;
  onOpenNotifications: () => void;
  onOpenSearch: () => void;
  onEditProfile: () => void;
  onShareProfile: () => void;
  onOpenFollowers: () => void;
  onOpenFollowing: () => void;
  onOpenStory: () => void;
  onCreateStory: () => void;
  onOpenInsights: () => void;
  onOpenMenu: () => void;
  onOpenReelCamera: () => void;
  onOpenAudio: () => void;
  onOpenReelComments: () => void;
  onOpenComments: () => void;
  onOpenShare: () => void;
  onEditMedia: () => void;
  onTagPeople: () => void;
  onSaveDraft: () => void;
  onViewPost: () => void;
  onOpenTrendingCurated: () => void;
  initialTab?: 'Home' | 'Profile';
}) {
  return (
    <Tab.Navigator
      initialRouteName={initialTab || 'Home'}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          lineHeight: 14,
          marginTop: 2,
        },
        tabBarStyle: {
          height: 64,
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingTop: 6,
          paddingBottom: 6,
          paddingHorizontal: 8,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => (
            <Home color={color} size={22} strokeWidth={1.85} />
          ),
        }}
      >
        {() => (
          <FollowingFeedScreen
            onSeeAllCreators={onSeeAllCreators}
            onOpenProfile={onOpenProfile}
            onOpenMessages={onOpenMessages}
            onOpenNotifications={onOpenNotifications}
            onOpenSearch={onOpenSearch}
            onOpenComments={onOpenComments}
            onOpenShare={onOpenShare}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Explore"
        options={{
          tabBarLabel: 'Explore',
          tabBarIcon: ({ color }) => (
            <Compass color={color} size={22} strokeWidth={1.85} />
          ),
        }}
      >
        {() => (
          <TrendingPostsScreen
            onOpenProfile={onOpenProfile}
            onViewPost={onViewPost}
            onOpenTrendingCurated={onOpenTrendingCurated}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Create"
        options={{
          tabBarLabel: () => null,
          tabBarItemStyle: {
            justifyContent: 'center',
            alignItems: 'center',
          },
          tabBarIconStyle: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 0,
            marginBottom: 0,
          },
          tabBarIcon: () => (
            <View style={tabStyles.createButton}>
              <Plus color={colors.buttonText} size={24} strokeWidth={2.2} />
            </View>
          ),
        }}
      >
        {({ navigation }) => (
          <CreatePostScreen
            onClose={() => navigation.navigate('Home')}
            onPublish={() => navigation.navigate('Home')}
            onEditMedia={onEditMedia}
            onTagPeople={onTagPeople}
            onSaveDraft={onSaveDraft}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Reels"
        options={{
          tabBarLabel: 'Reels',
          tabBarIcon: ({ color }) => (
            <Film color={color} size={22} strokeWidth={1.85} />
          ),
        }}
      >
        {() => (
          <ReelsFeedScreen
            onOpenCamera={onOpenReelCamera}
            onOpenAudio={onOpenAudio}
            onOpenComments={onOpenReelComments}
            onOpenProfile={onOpenProfile}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Profile"
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused }) => {
            const avatarUrl = getAuthSession().user?.avatarUrl;
            const hasValidAvatar = Boolean(
              avatarUrl && !avatarUrl.startsWith('blob:')
            );
            return (
              <View
                style={[
                  tabStyles.profileAvatar,
                  focused && tabStyles.profileAvatarFocused,
                  !hasValidAvatar && {
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: colors.card,
                  },
                ]}
              >
                {hasValidAvatar ? (
                  <Image
                    source={{ uri: avatarUrl! }}
                    style={tabStyles.profileImage}
                    resizeMode="cover"
                  />
                ) : (
                  <User
                    color={focused ? colors.primary : colors.textSecondary}
                    size={15}
                    strokeWidth={2}
                  />
                )}
              </View>
            );
          },
        }}
      >
        {({ navigation }) => (
          <ProfileScreen
            onEditProfile={onEditProfile}
            onShareProfile={onShareProfile}
            onOpenFollowers={onOpenFollowers}
            onOpenFollowing={onOpenFollowing}
            onOpenStory={onOpenStory}
            onCreateStory={onCreateStory}
            onOpenInsights={onOpenInsights}
            onOpenMenu={onOpenMenu}
            onCreatePost={() => navigation.navigate('Create')}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

const tabStyles = StyleSheet.create({
  createButton: {
    width: 44,
    height: 44,
    borderRadius: 9999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatar: {
    width: 24,
    height: 24,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  profileAvatarFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
});

export default function AppNavigator() {
  const [authStep, setAuthStep] = useState<'splash' | 'welcome' | 'login' | 'onboarding' | 'register' | 'verifyOtp' | 'forgotPassword' | 'verifyResetOtp' | 'resetPassword' | 'createUsername' | 'completeProfile' | 'selectInterests' | 'findFriends' | 'appPermissions' | 'twoFactor' | 'main'>('splash');
  const [resetEmail, setResetEmail] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [showSuggestedCreators, setShowSuggestedCreators] = useState(false);
  const [showOtherProfile, setShowOtherProfile] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | undefined>(undefined);
  const [initialTab, setInitialTab] = useState<'Home' | 'Profile'>('Home');
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [followTab, setFollowTab] = useState<'followers' | 'following' | null>(
    null
  );
  const [showShareQr, setShowShareQr] = useState(false);
  const [showCreatorDashboard, setShowCreatorDashboard] = useState(false);
  const [showCreatorAnalytics, setShowCreatorAnalytics] = useState(false);
  const [showAudienceInsights, setShowAudienceInsights] = useState(false);
  const [showContentPerformance, setShowContentPerformance] = useState(false);
  const [showEarningsDashboard, setShowEarningsDashboard] = useState(false);
  const [showCreatorWallet, setShowCreatorWallet] = useState(false);
  const [showTransactions, setShowTransactions] = useState(false);
  const [showPayoutSettings, setShowPayoutSettings] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [showSubscriptionPlans, setShowSubscriptionPlans] = useState(false);
  const [showSubscribers, setShowSubscribers] = useState(false);
  const [showExclusiveContent, setShowExclusiveContent] = useState(false);
  const [showBrandCollabs, setShowBrandCollabs] = useState(false);
  const [showPartnershipRequests, setShowPartnershipRequests] = useState(false);
  const [showAdManager, setShowAdManager] = useState(false);
  const [showBoostPost, setShowBoostPost] = useState(false);
  const [showCampaignResults, setShowCampaignResults] = useState(false);
  const [showEligibilityStatus, setShowEligibilityStatus] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(false);
  const [showGoLiveSettings, setShowGoLiveSettings] = useState(false);
  const [showLiveAudience, setShowLiveAudience] = useState(false);
  const [showLiveComments, setShowLiveComments] = useState(false);
  const [showLiveModerators, setShowLiveModerators] = useState(false);
  const [showAddGuest, setShowAddGuest] = useState(false);
  const [showLiveGifts, setShowLiveGifts] = useState(false);
  const [showLiveGiftsHistory, setShowLiveGiftsHistory] = useState(false);
  const [showLiveReport, setShowLiveReport] = useState(false);
  const [showLiveReplay, setShowLiveReplay] = useState(false);
  const [showLiveAnalytics, setShowLiveAnalytics] = useState(false);
  const [showLiveModerationSettings, setShowLiveModerationSettings] =
    useState(false);
  const [showFeedPreferences, setShowFeedPreferences] = useState(false);
  const [showFeedStates, setShowFeedStates] = useState(false);
  const [showForYouFeed, setShowForYouFeed] = useState(false);
  const [showLatestFeed, setShowLatestFeed] = useState(false);
  const [showLikedPosts, setShowLikedPosts] = useState(false);
  const [showRecentlyViewed, setShowRecentlyViewed] = useState(false);
  const [showSavedPosts, setShowSavedPosts] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [showAudienceLists, setShowAudienceLists] = useState(false);
  const [showReelInsights, setShowReelInsights] = useState(false);
  const [showTemplatesEffects, setShowTemplatesEffects] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLikesNotifs, setShowLikesNotifs] = useState(false);
  const [showCommentsNotifs, setShowCommentsNotifs] = useState(false);
  const [showNewFollowers, setShowNewFollowers] = useState(false);
  const [showMentionsNotifs, setShowMentionsNotifs] = useState(false);
  const [showBirthdays, setShowBirthdays] = useState(false);
  const [showLiveAlerts, setShowLiveAlerts] = useState(false);
  const [showSavedReels, setShowSavedReels] = useState(false);
  const [showSavedVideos, setShowSavedVideos] = useState(false);
  const [showMyCollections, setShowMyCollections] = useState(false);
  const [showEditCollection, setShowEditCollection] = useState(false);
  const [showCollectionDetail, setShowCollectionDetail] = useState(false);
  const [showCommunities, setShowCommunities] = useState(false);
  const [showCommunityDetail, setShowCommunityDetail] = useState(false);
  const [showCreateCommunity, setShowCreateCommunity] = useState(false);
  const [showCommunityRules, setShowCommunityRules] = useState(false);
  const [showCommunityMembers, setShowCommunityMembers] = useState(false);
  const [showCommunityAdmin, setShowCommunityAdmin] = useState(false);
  const [showCommunityRequests, setShowCommunityRequests] = useState(false);
  const [showCommunitySettings, setShowCommunitySettings] = useState(false);
  const [showCommunityFeed, setShowCommunityFeed] = useState(false);
  const [showCommunityInvite, setShowCommunityInvite] = useState(false);
  const [showEvents, setShowEvents] = useState(false);
  const [showEventDetail, setShowEventDetail] = useState(false);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [showEventParticipants, setShowEventParticipants] = useState(false);
  const [showEventReminders, setShowEventReminders] = useState(false);
  const [showCreatePoll, setShowCreatePoll] = useState(false);
  const [showPollResults, setShowPollResults] = useState(false);
  const [showPushSettings, setShowPushSettings] = useState(false);
  const [showEmailSettings, setShowEmailSettings] = useState(false);
  const [showInAppAlerts, setShowInAppAlerts] = useState(false);
  const [showLoginActivity, setShowLoginActivity] = useState(false);
  const [showDeviceManagement, setShowDeviceManagement] = useState(false);
  const [showLoginAlerts, setShowLoginAlerts] = useState(false);
  const [showPrivacyCheckup, setShowPrivacyCheckup] = useState(false);
  const [showWhoCanTagMe, setShowWhoCanTagMe] = useState(false);
  const [showWhoCanMentionMe, setShowWhoCanMentionMe] = useState(false);
  const [showWhoCanMessageMe, setShowWhoCanMessageMe] = useState(false);
  const [showCommentControls, setShowCommentControls] = useState(false);
  const [showSensitiveContent, setShowSensitiveContent] = useState(false);
  const [showReportHistory, setShowReportHistory] = useState(false);
  const [showAppealSubmitted, setShowAppealSubmitted] = useState(false);
  const [showCommunityGuidelines, setShowCommunityGuidelines] =
    useState(false);
  const [showTermsConditions, setShowTermsConditions] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showHelpCenter, setShowHelpCenter] = useState(false);
  const [showContactSupport, setShowContactSupport] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [showCreateTicket, setShowCreateTicket] = useState(false);
  const [showMyTickets, setShowMyTickets] = useState(false);
  const [showTicketDetail, setShowTicketDetail] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showReportProblem, setShowReportProblem] = useState(false);
  const [showBugReport, setShowBugReport] = useState(false);
  const [showFeatureRequest, setShowFeatureRequest] = useState(false);
  const [showAppVersion, setShowAppVersion] = useState(false);
  const [showAppLanguage, setShowAppLanguage] = useState(false);
  const [showThemeSelection, setShowThemeSelection] = useState(false);
  const [showDataSaver, setShowDataSaver] = useState(false);
  const [showMediaAutoDownload, setShowMediaAutoDownload] = useState(false);
  const [showUploadQuality, setShowUploadQuality] = useState(false);
  const [showAccessibility, setShowAccessibility] = useState(false);
  const [showFontSize, setShowFontSize] = useState(false);
  const [showStorageManagement, setShowStorageManagement] = useState(false);
  const [showCacheManagement, setShowCacheManagement] = useState(false);
  const [showLocationPermissions, setShowLocationPermissions] =
    useState(false);
  const [showMicrophonePermissions, setShowMicrophonePermissions] =
    useState(false);
  const [showCameraPermissions, setShowCameraPermissions] = useState(false);
  const [showContactsSync, setShowContactsSync] = useState(false);
  const [showCalendarSync, setShowCalendarSync] = useState(false);
  const [showAboutApp, setShowAboutApp] = useState(false);
  const [showWhatsNew, setShowWhatsNew] = useState(false);
  const [showRateApp, setShowRateApp] = useState(false);
  const [showShareApp, setShowShareApp] = useState(false);
  const [showExploreSearch, setShowExploreSearch] = useState(false);
  const [showActiveSearch, setShowActiveSearch] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showHashtagDetail, setShowHashtagDetail] = useState(false);
  const [showLocationExplore, setShowLocationExplore] = useState(false);
  const [showTrendingCurated, setShowTrendingCurated] = useState(false);
  const [showVisualSearch, setShowVisualSearch] = useState(false);
  const [showSearchFilters, setShowSearchFilters] = useState(false);
  const [showSearchStates, setShowSearchStates] = useState(false);
  const [showTrendingHashtags, setShowTrendingHashtags] = useState(false);
  const [showTrendingReels, setShowTrendingReels] = useState(false);
  const [showTrendingCreators, setShowTrendingCreators] = useState(false);
  const [showSearchPeople, setShowSearchPeople] = useState(false);
  const [showSearchPosts, setShowSearchPosts] = useState(false);
  const [showSearchHashtags, setShowSearchHashtags] = useState(false);
  const [showSearchAudio, setShowSearchAudio] = useState(false);
  const [showSearchPlaces, setShowSearchPlaces] = useState(false);
  const [showLocationDetail, setShowLocationDetail] = useState(false);
  const [showSettingsHub, setShowSettingsHub] = useState(false);
  const [showAccountCenter, setShowAccountCenter] = useState(false);
  const [showPrivacyControls, setShowPrivacyControls] = useState(false);
  const [showSecuritySessions, setShowSecuritySessions] = useState(false);
  const [showTwoFactorSettings, setShowTwoFactorSettings] = useState(false);
  const [showBlockedRestricted, setShowBlockedRestricted] = useState(false);
  const [showNotifPrefs, setShowNotifPrefs] = useState(false);
  const [showAppearance, setShowAppearance] = useState(false);
  const [showDataStorage, setShowDataStorage] = useState(false);
  const [showVideoQuality, setShowVideoQuality] = useState(false);
  const [showPlaybackSettings, setShowPlaybackSettings] = useState(false);
  const [showChatBackup, setShowChatBackup] = useState(false);
  const [showHiddenWords, setShowHiddenWords] = useState(false);
  const [showHelpStatus, setShowHelpStatus] = useState(false);
  const [showChangeUsername, setShowChangeUsername] = useState(false);
  const [showVerifyEmail, setShowVerifyEmail] = useState(false);
  const [showChangeMobile, setShowChangeMobile] = useState(false);
  const [showVerifyMobileOtp, setShowVerifyMobileOtp] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showDeactivateAccount, setShowDeactivateAccount] = useState(false);
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [showDownloadData, setShowDownloadData] = useState(false);
  const [showConnectedAccounts, setShowConnectedAccounts] = useState(false);
  const [showProfileVisitors, setShowProfileVisitors] = useState(false);
  const [showChangeEmail, setShowChangeEmail] = useState(false);
  const [showMutualFriends, setShowMutualFriends] = useState(false);
  const [showFollowRequests, setShowFollowRequests] = useState(false);
  const [followRequestsFromFollowers, setFollowRequestsFromFollowers] = useState(false);
  const [showPeopleYouMayKnow, setShowPeopleYouMayKnow] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showEditMedia, setShowEditMedia] = useState(false);
  const [showTagPeople, setShowTagPeople] = useState(false);
  const [showPostDetail, setShowPostDetail] = useState(false);
  const [showEditPost, setShowEditPost] = useState(false);
  const [showPostInsights, setShowPostInsights] = useState(false);
  const [showReportPost, setShowReportPost] = useState(false);
  const [showArchivedPosts, setShowArchivedPosts] = useState(false);
  const [showRecentlyDeleted, setShowRecentlyDeleted] = useState(false);
  const [showTaggedPosts, setShowTaggedPosts] = useState(false);
  const [showPostAudience, setShowPostAudience] = useState(false);
  const [showSchedulePost, setShowSchedulePost] = useState(false);
  const [showDraftPreview, setShowDraftPreview] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showSharePost, setShowSharePost] = useState(false);
  const [showDraftsQueue, setShowDraftsQueue] = useState(false);
  const [showStoryViewer, setShowStoryViewer] = useState(false);
  const [showCreateStory, setShowCreateStory] = useState(false);
  const [showStoryInsights, setShowStoryInsights] = useState(false);
  const [showStoryPrivacy, setShowStoryPrivacy] = useState(false);
  const [showStoryReply, setShowStoryReply] = useState(false);
  const [showStoryReaction, setShowStoryReaction] = useState(false);
  const [showCreateHighlight, setShowCreateHighlight] = useState(false);
  const [showEditHighlight, setShowEditHighlight] = useState(false);
  const [showHideStoryFrom, setShowHideStoryFrom] = useState(false);
  const [showStoryMusic, setShowStoryMusic] = useState(false);
  const [showStoryLinkSettings, setShowStoryLinkSettings] = useState(false);
  const [showRecordReel, setShowRecordReel] = useState(false);
  const [reelMediaUri, setReelMediaUri] = useState<string | undefined>(undefined);
  const [reelDuration, setReelDuration] = useState<number | undefined>(undefined);
  const [reelAudio, setReelAudio] = useState<{
    trackName: string;
    artistName: string;
    previewUrl?: string;
  } | null>(null);
  const [showReelEditor, setShowReelEditor] = useState(false);
  const [showAudio, setShowAudio] = useState(false);
  const [showPublishReel, setShowPublishReel] = useState(false);
  const [showReelComments, setShowReelComments] = useState(false);
  const [showReelDetail, setShowReelDetail] = useState(false);
  const [showOriginalAudio, setShowOriginalAudio] = useState(false);
  const [showSaveAudio, setShowSaveAudio] = useState(false);
  const [showSavedAudio, setShowSavedAudio] = useState(false);
  const [showRemixReel, setShowRemixReel] = useState(false);
  const [showReelDrafts, setShowReelDrafts] = useState(false);
  const [showSelectCover, setShowSelectCover] = useState(false);
  const [showReelAudience, setShowReelAudience] = useState(false);
  const [showChatInbox, setShowChatInbox] = useState(false);
  const [showMessageRequests, setShowMessageRequests] = useState(false);
  const [showDirectChat, setShowDirectChat] = useState(false);
  const [showGroupChat, setShowGroupChat] = useState(false);
  const [showGroupDetails, setShowGroupDetails] = useState(false);
  const [showIncomingCall, setShowIncomingCall] = useState(false);
  const [showCallSettings, setShowCallSettings] = useState(false);
  const [showAddGroupMembers, setShowAddGroupMembers] = useState(false);
  const [showGroupAdminSettings, setShowGroupAdminSettings] = useState(false);
  const [showSharedMedia, setShowSharedMedia] = useState(false);
  const [showPinnedMessages, setShowPinnedMessages] = useState(false);
  const [showMessageSearch, setShowMessageSearch] = useState(false);
  const [showDisappearing, setShowDisappearing] = useState(false);
  const [showChatWallpaper, setShowChatWallpaper] = useState(false);
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showChatInfo, setShowChatInfo] = useState(false);
  const [showVoiceSheet, setShowVoiceSheet] = useState(false);
  const [showCallHistory, setShowCallHistory] = useState(false);
  const [showActiveAudioCall, setShowActiveAudioCall] = useState(false);
  const [showActiveVideoCall, setShowActiveVideoCall] = useState(false);

  if (authStep === 'splash') {
    return <SplashScreen onFinish={() => setAuthStep('welcome')} />;
  }

  if (authStep === 'welcome') {
    return (
      <WelcomeScreen
        onCreateAccount={() => setAuthStep('onboarding')}
        onSignIn={() => setAuthStep('login')}
        onContinueGuest={() => setAuthStep('main')}
      />
    );
  }

  if (authStep === 'login') {
    return (
      <LoginScreen
        onBack={() => setAuthStep('welcome')}
        onSignIn={() => setAuthStep('main')}
        onForgotPassword={() => setAuthStep('forgotPassword')}
        onCreateAccount={() => setAuthStep('register')}
        onBrowseAsGuest={() => setAuthStep('main')}
      />
    );
  }

  if (authStep === 'onboarding') {
    return (
      <OnboardingScreen
        onFinish={() => setAuthStep('register')}
        onSkip={() => setAuthStep('register')}
      />
    );
  }

  if (authStep === 'register') {
    return (
      <RegisterScreen
        onBack={() => setAuthStep('onboarding')}
        onContinue={(email) => {
          if (email) setRegisterEmail(email);
          setAuthStep('verifyOtp');
        }}
        onSignIn={() => setAuthStep('login')}
      />
    );
  }

  if (authStep === 'verifyOtp') {
    return (
      <VerifyOtpScreen
        contact={registerEmail || 'sophia@studio.dk'}
        onBack={() => setAuthStep('register')}
        onChangeEmail={() => setAuthStep('register')}
        onVerify={() => setAuthStep('createUsername')}
      />
    );
  }

  if (authStep === 'createUsername') {
    return (
      <CreateUsernameScreen
        email={registerEmail || undefined}
        onBack={() => setAuthStep('verifyOtp')}
        onClaim={() => setAuthStep('completeProfile')}
      />
    );
  }

  if (authStep === 'completeProfile') {
    return (
      <CompleteProfileScreen
        email={registerEmail || undefined}
        onBack={() => setAuthStep('createUsername')}
        onSkip={() => setAuthStep('selectInterests')}
        onSave={() => setAuthStep('selectInterests')}
      />
    );
  }

  if (authStep === 'selectInterests') {
    return (
      <SelectInterestsScreen
        email={registerEmail || undefined}
        onBack={() => setAuthStep('completeProfile')}
        onSkip={() => setAuthStep('findFriends')}
        onContinue={() => setAuthStep('findFriends')}
      />
    );
  }

  if (authStep === 'findFriends') {
    return (
      <FindFriendsScreen
        email={registerEmail || undefined}
        onBack={() => setAuthStep('selectInterests')}
        onSkip={() => setAuthStep('appPermissions')}
        onContinue={() => setAuthStep('appPermissions')}
      />
    );
  }

  if (authStep === 'appPermissions') {
    return (
      <AppPermissionsScreen
        email={registerEmail || undefined}
        onBack={() => setAuthStep('findFriends')}
        onSkip={() => setAuthStep('twoFactor')}
        onAllow={() => setAuthStep('twoFactor')}
      />
    );
  }

  if (authStep === 'twoFactor') {
    return (
      <TwoFactorTermsScreen
        email={registerEmail || undefined}
        onBack={() => setAuthStep('appPermissions')}
        onSkip={() => setAuthStep('main')}
        onFinish={() => setAuthStep('main')}
      />
    );
  }

  if (authStep === 'forgotPassword') {
    return (
      <ForgotPasswordScreen
        onBack={() => setAuthStep('login')}
        onSendCode={(email) => {
          setResetEmail(email);
          setAuthStep('verifyResetOtp');
        }}
        onUpdatePassword={() => setAuthStep('login')}
        onBackToSignIn={() => setAuthStep('login')}
      />
    );
  }

  if (authStep === 'verifyResetOtp') {
    return (
      <VerifyOtpScreen
        contact={resetEmail || 'alex@kanso.social'}
        onBack={() => setAuthStep('forgotPassword')}
        onChangeEmail={() => setAuthStep('forgotPassword')}
        onVerify={() => setAuthStep('resetPassword')}
      />
    );
  }

  if (authStep === 'resetPassword') {
    return (
      <ResetPasswordScreen
        email={resetEmail || undefined}
        onBack={() => setAuthStep('verifyResetOtp')}
        onUpdatePassword={() => setAuthStep('login')}
        onBackToSignIn={() => setAuthStep('login')}
      />
    );
  }

  if (showAudio) {
    return (
      <AudioScreen
        onBack={() => setShowAudio(false)}
        onUseAudio={() => {
          setShowAudio(false);
          setShowRecordReel(true);
        }}
      />
    );
  }

  if (showChatWallpaper) {
    return (
      <ChatWallpaperScreen
        onBack={() => {
          setShowChatWallpaper(false);
          setShowGroupDetails(true);
        }}
        onApply={() => {
          setShowChatWallpaper(false);
          setShowGroupDetails(true);
        }}
      />
    );
  }

  if (showDisappearing) {
    return (
      <DisappearingMessagesScreen
        onBack={() => {
          setShowDisappearing(false);
          setShowGroupDetails(true);
        }}
        onSave={() => {
          setShowDisappearing(false);
          setShowGroupDetails(true);
        }}
      />
    );
  }

  if (showMessageSearch) {
    return (
      <MessageSearchScreen
        onBack={() => {
          setShowMessageSearch(false);
          setShowGroupDetails(true);
        }}
        onSelectResult={() => {
          setShowMessageSearch(false);
          setShowGroupChat(true);
        }}
      />
    );
  }

  if (showPinnedMessages) {
    return (
      <PinnedMessagesScreen
        onBack={() => {
          setShowPinnedMessages(false);
          setShowGroupDetails(true);
        }}
        onJumpToMessage={() => {
          setShowPinnedMessages(false);
          setShowGroupChat(true);
        }}
      />
    );
  }

  if (showSharedMedia) {
    return (
      <SharedMediaScreen
        onBack={() => {
          setShowSharedMedia(false);
          setShowGroupDetails(true);
        }}
      />
    );
  }

  if (showCallSettings) {
    return (
      <CallSettingsScreen
        onBack={() => {
          setShowCallSettings(false);
          setShowCallHistory(true);
        }}
      />
    );
  }

  if (showIncomingCall) {
    return (
      <IncomingCallScreen
        onAccept={() => {
          setShowIncomingCall(false);
          setShowActiveVideoCall(true);
        }}
        onDecline={() => {
          setShowIncomingCall(false);
          setShowCallHistory(true);
        }}
        onMessage={() => {
          setShowIncomingCall(false);
          setShowDirectChat(true);
        }}
        onRemindMe={() => {
          setShowIncomingCall(false);
          setShowCallHistory(true);
        }}
      />
    );
  }

  if (showGroupAdminSettings) {
    return (
      <GroupAdminSettingsScreen
        onBack={() => {
          setShowGroupAdminSettings(false);
          setShowGroupDetails(true);
        }}
      />
    );
  }

  if (showAddGroupMembers) {
    return (
      <AddGroupMembersScreen
        onBack={() => {
          setShowAddGroupMembers(false);
          setShowGroupDetails(true);
        }}
        onAdd={() => {
          setShowAddGroupMembers(false);
          setShowGroupDetails(true);
        }}
      />
    );
  }

  if (showGroupDetails) {
    return (
      <GroupChatDetailsScreen
        onBack={() => {
          setShowGroupDetails(false);
          setShowGroupChat(true);
        }}
        onAddMember={() => {
          setShowGroupDetails(false);
          setShowAddGroupMembers(true);
        }}
        onOpenSearch={() => {
          setShowGroupDetails(false);
          setShowMessageSearch(true);
        }}
        onOpenAdminSettings={() => {
          setShowGroupDetails(false);
          setShowGroupAdminSettings(true);
        }}
        onOpenSharedMedia={() => {
          setShowGroupDetails(false);
          setShowSharedMedia(true);
        }}
        onOpenPinnedMessages={() => {
          setShowGroupDetails(false);
          setShowPinnedMessages(true);
        }}
        onOpenDisappearing={() => {
          setShowGroupDetails(false);
          setShowDisappearing(true);
        }}
        onOpenWallpaper={() => {
          setShowGroupDetails(false);
          setShowChatWallpaper(true);
        }}
        onLeaveGroup={() => {
          setShowGroupDetails(false);
          setShowChatInbox(true);
        }}
        onOpenProfile={() => {
          setShowGroupDetails(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showGroupChat) {
    return (
      <GroupChatScreen
        onBack={() => {
          setShowGroupChat(false);
          setShowChatInbox(true);
        }}
        onOpenDetails={() => {
          setShowGroupChat(false);
          setShowGroupDetails(true);
        }}
      />
    );
  }

  if (showDirectChat) {
    return (
      <DirectChatScreen
        onBack={() => {
          setShowDirectChat(false);
          setShowChatInbox(true);
        }}
        onOpenProfile={() => {
          setShowDirectChat(false);
          setShowChatInfo(true);
        }}
        onOpenVoiceSheet={() => {
          setShowDirectChat(false);
          setShowVoiceSheet(true);
        }}
      />
    );
  }

  if (showMessageRequests) {
    return (
      <MessageRequestsScreen
        onBack={() => {
          setShowMessageRequests(false);
          setShowChatInbox(true);
        }}
        onAccept={() => {
          setShowMessageRequests(false);
          setShowChatInbox(true);
        }}
      />
    );
  }

  if (showActiveVideoCall) {
    return (
      <ActiveVideoCallScreen
        onEndCall={() => {
          setShowActiveVideoCall(false);
          setShowCallHistory(true);
        }}
      />
    );
  }

  if (showActiveAudioCall) {
    return (
      <ActiveAudioCallScreen
        onMinimize={() => {
          setShowActiveAudioCall(false);
          setShowCallHistory(true);
        }}
        onEndCall={() => {
          setShowActiveAudioCall(false);
          setShowCallHistory(true);
        }}
        onSwitchToVideo={() => {
          setShowActiveAudioCall(false);
          setShowActiveVideoCall(true);
        }}
      />
    );
  }

  if (showCallHistory) {
    return (
      <CallHistoryScreen
        onBack={() => {
          setShowCallHistory(false);
          setShowChatInbox(true);
        }}
        onStartCall={(item) => {
          setShowCallHistory(false);
          if (item.type === 'video') {
            setShowActiveVideoCall(true);
          } else {
            setShowActiveAudioCall(true);
          }
        }}
        onNewCall={() => {
          setShowCallHistory(false);
          setShowIncomingCall(true);
        }}
        onOpenSettings={() => {
          setShowCallHistory(false);
          setShowCallSettings(true);
        }}
      />
    );
  }

  if (showVoiceSheet) {
    return (
      <VoiceAttachmentSheetScreen
        onBack={() => {
          setShowVoiceSheet(false);
          setShowDirectChat(true);
        }}
        onDeleteVoice={() => {
          setShowVoiceSheet(false);
          setShowDirectChat(true);
        }}
        onSendVoice={() => {
          setShowVoiceSheet(false);
          setShowDirectChat(true);
        }}
      />
    );
  }

  if (showChatInfo) {
    return (
      <ChatInfoScreen
        onBack={() => {
          setShowChatInfo(false);
          setShowDirectChat(true);
        }}
        onOpenProfile={() => {
          setShowChatInfo(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showCreateGroup) {
    return (
      <CreateGroupScreen
        onBack={() => {
          setShowCreateGroup(false);
          setShowNewMessage(true);
        }}
        onAddMore={() => {
          setShowCreateGroup(false);
          setShowNewMessage(true);
        }}
        onCreateGroup={() => {
          setShowCreateGroup(false);
          setShowGroupChat(true);
        }}
      />
    );
  }

  if (showNewMessage) {
    return (
      <NewMessageScreen
        onBack={() => {
          setShowNewMessage(false);
          setShowChatInbox(true);
        }}
        onCreateGroup={() => {
          setShowNewMessage(false);
          setShowCreateGroup(true);
        }}
        onStartChat={(selectedUsers) => {
          setShowNewMessage(false);
          if (selectedUsers.length > 1) {
            setShowGroupChat(true);
          } else {
            setShowDirectChat(true);
          }
        }}
      />
    );
  }

  if (showChatInbox) {
    return (
      <ChatInboxScreen
        onBack={() => setShowChatInbox(false)}
        onOpenChat={(id) => {
          setShowChatInbox(false);
          if (id === '2') {
            setShowGroupChat(true);
          } else {
            setShowDirectChat(true);
          }
        }}
        onOpenRequests={() => {
          setShowChatInbox(false);
          setShowMessageRequests(true);
        }}
        onOpenCalls={() => {
          setShowChatInbox(false);
          setShowCallHistory(true);
        }}
        onNewMessage={() => {
          setShowChatInbox(false);
          setShowNewMessage(true);
        }}
      />
    );
  }

  if (showReelAudience) {
    return (
      <ReelAudienceScreen
        onBack={() => {
          setShowReelAudience(false);
          setShowPublishReel(true);
        }}
        onSave={() => {
          setShowReelAudience(false);
          setShowPublishReel(true);
        }}
      />
    );
  }

  if (showSelectCover) {
    return (
      <SelectCoverScreen
        onBack={() => {
          setShowSelectCover(false);
          setShowPublishReel(true);
        }}
        onDone={() => {
          setShowSelectCover(false);
          setShowPublishReel(true);
        }}
      />
    );
  }

  if (showReelDrafts) {
    return (
      <ReelDraftsScreen
        onBack={() => setShowReelDrafts(false)}
        onOpenDraft={() => {
          setShowReelDrafts(false);
          setShowReelEditor(true);
        }}
      />
    );
  }

  if (showRemixReel) {
    return (
      <RemixReelScreen
        onClose={() => {
          setShowRemixReel(false);
          setShowReelDetail(true);
        }}
        onNext={(mediaUri, durationSec) => {
          if (mediaUri) setReelMediaUri(mediaUri);
          if (durationSec) setReelDuration(durationSec);
          setShowReelDetail(false);
          setShowRemixReel(false);
          setShowReelEditor(true);
        }}
      />
    );
  }

  if (showSavedAudio) {
    return (
      <SavedAudioScreen
        onBack={() => {
          setShowSavedAudio(false);
          setShowSaveAudio(true);
        }}
        onUseAudio={() => {
          setShowSavedAudio(false);
          setShowRecordReel(true);
        }}
      />
    );
  }

  if (showSaveAudio) {
    return (
      <SaveAudioScreen
        onClose={() => {
          setShowSaveAudio(false);
          setShowOriginalAudio(true);
        }}
        onDone={() => {
          setShowSaveAudio(false);
          setShowOriginalAudio(true);
        }}
        onViewSaved={() => {
          setShowSaveAudio(false);
          setShowSavedAudio(true);
        }}
      />
    );
  }

  if (showOriginalAudio) {
    return (
      <OriginalAudioScreen
        onBack={() => {
          setShowOriginalAudio(false);
          setShowReelDetail(true);
        }}
        onViewCreator={() => {
          setShowOriginalAudio(false);
          setShowOtherProfile(true);
        }}
        onOpenReel={() => {
          setShowOriginalAudio(false);
          setShowReelDetail(true);
        }}
        onUseAudio={() => {
          setShowOriginalAudio(false);
          setShowRecordReel(true);
        }}
      />
    );
  }

  if (showReelDetail) {
    return (
      <ReelDetailScreen
        onBack={() => setShowReelDetail(false)}
        onOpenComments={() => setShowReelComments(true)}
        onOpenAudio={() => setShowAudio(true)}
        onOpenShare={() => setShowSharePost(true)}
        onOpenProfile={() => {
          setShowReelDetail(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showReelComments) {
    return (
      <ReelCommentsScreen
        onClose={() => setShowReelComments(false)}
        onReplyWithReel={() => {
          setShowReelComments(false);
          setShowRecordReel(true);
        }}
      />
    );
  }

  if (showPublishReel) {
    return (
      <PublishReelScreen
        mediaUri={reelMediaUri}
        selectedAudio={reelAudio}
        onBack={() => {
          setShowPublishReel(false);
          setShowReelEditor(true);
        }}
        onShare={() => setShowPublishReel(false)}
        onSaveDraft={() => {
          setShowPublishReel(false);
          setShowReelDrafts(true);
        }}
        onEditCover={() => {
          setShowPublishReel(false);
          setShowSelectCover(true);
        }}
        onOpenAudience={() => {
          setShowPublishReel(false);
          setShowReelAudience(true);
        }}
      />
    );
  }

  if (showReelEditor) {
    return (
      <ReelTimelineEditorScreen
        key={reelMediaUri || 'empty'}
        initialMediaUri={reelMediaUri}
        initialDuration={reelDuration}
        selectedAudio={reelAudio}
        onBack={() => {
          setShowReelEditor(false);
          setShowRecordReel(true);
        }}
        onNext={() => {
          setShowReelEditor(false);
          setShowPublishReel(true);
        }}
      />
    );
  }

  if (showRecordReel) {
    return (
      <RecordReelScreen
        onClose={() => setShowRecordReel(false)}
        onOpenAudio={() => {
          setShowRecordReel(false);
          setShowAudio(true);
        }}
        onNext={(
          mediaUri?: string,
          audio?: { trackName: string; artistName: string; previewUrl?: string } | null,
          durationSeconds?: number
        ) => {
          setReelMediaUri(mediaUri);
          setReelAudio(audio ?? null);
          setReelDuration(durationSeconds);
          setShowRecordReel(false);
          setShowReelEditor(true);
        }}
      />
    );
  }

  if (showStoryInsights) {
    return (
      <StoryInsightsScreen
        onBack={() => setShowStoryInsights(false)}
        onDelete={() => setShowStoryInsights(false)}
      />
    );
  }

  if (showCreateStory) {
    return (
      <CreateStoryScreen
        onClose={() => setShowCreateStory(false)}
        onShareStory={() => setShowCreateStory(false)}
        onShareCloseFriends={() => setShowCreateStory(false)}
      />
    );
  }

  if (showStoryViewer) {
    return (
      <StoryViewerScreen
        onClose={() => setShowStoryViewer(false)}
        onOpenInsights={() => {
          setShowStoryViewer(false);
          setShowStoryInsights(true);
        }}
      />
    );
  }

  if (showDraftsQueue) {
    return (
      <DraftsQueueScreen
        onBack={() => setShowDraftsQueue(false)}
        onEdit={() => setShowDraftsQueue(false)}
        onPublish={() => setShowDraftsQueue(false)}
      />
    );
  }

  if (showSharePost) {
    return (
      <SharePostScreen
        onClose={() => setShowSharePost(false)}
        onSend={() => setShowSharePost(false)}
        onAddToStory={() => {
          setShowSharePost(false);
          setShowCreateStory(true);
        }}
      />
    );
  }

  if (showComments) {
    return <CommentsScreen onBack={() => setShowComments(false)} />;
  }

  if (showDraftPreview) {
    return (
      <DraftPreviewScreen
        onBack={() => {
          setShowDraftPreview(false);
          setShowDraftsQueue(true);
        }}
        onEdit={() => {
          setShowDraftPreview(false);
          setShowEditPost(true);
        }}
        onDiscard={() => {
          setShowDraftPreview(false);
          setShowDraftsQueue(true);
        }}
        onPublish={() => {
          setShowDraftPreview(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showSchedulePost) {
    return (
      <SchedulePostScreen
        onBack={() => setShowSchedulePost(false)}
        onSchedule={() => {
          setShowSchedulePost(false);
          setShowDraftsQueue(true);
        }}
      />
    );
  }

  if (showPostAudience) {
    return (
      <PostAudienceScreen
        onBack={() => setShowPostAudience(false)}
        onDone={() => setShowPostAudience(false)}
      />
    );
  }

  if (showTaggedPosts) {
    return (
      <TaggedPostsScreen
        onBack={() => setShowTaggedPosts(false)}
        onOpenPost={() => {
          setShowTaggedPosts(false);
          setShowPostDetail(true);
        }}
        onReviewTag={() => {
          setShowTaggedPosts(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showRecentlyDeleted) {
    return (
      <RecentlyDeletedScreen
        onBack={() => setShowRecentlyDeleted(false)}
      />
    );
  }

  if (showArchivedPosts) {
    return (
      <ArchivedPostsScreen
        onBack={() => setShowArchivedPosts(false)}
        onOpenPost={() => {
          setShowArchivedPosts(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showReportPost) {
    return (
      <ReportPostScreen
        onBack={() => {
          setShowReportPost(false);
          setShowPostDetail(true);
        }}
        onSubmit={() => {
          setShowReportPost(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showPostInsights) {
    return (
      <PostInsightsScreen
        onBack={() => {
          setShowPostInsights(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showEditPost) {
    return (
      <EditPostScreen
        onCancel={() => {
          setShowEditPost(false);
          setShowPostDetail(true);
        }}
        onSave={() => {
          setShowEditPost(false);
          setShowPostDetail(true);
        }}
        onTagPeople={() => {
          setShowEditPost(false);
          setShowTagPeople(true);
        }}
      />
    );
  }

  if (showPostDetail) {
    return (
      <PostDetailScreen
        onBack={() => setShowPostDetail(false)}
        onOpenComments={() => setShowComments(true)}
        onSharePost={() => setShowSharePost(true)}
        onOpenProfile={() => {
          setShowPostDetail(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showTagPeople) {
    return (
      <TagPeopleScreen
        onBack={() => setShowTagPeople(false)}
        onSave={() => setShowTagPeople(false)}
      />
    );
  }

  if (showEditMedia) {
    return (
      <EditMediaScreen
        onBack={() => setShowEditMedia(false)}
        onDone={() => setShowEditMedia(false)}
      />
    );
  }

  if (showFavorites) {
    return (
      <FavoritesScreen
        onBack={() => setShowFavorites(false)}
      />
    );
  }

  if (showPeopleYouMayKnow) {
    return (
      <PeopleYouMayKnowScreen
        onBack={() => setShowPeopleYouMayKnow(false)}
        onOpenProfile={() => {
          setShowPeopleYouMayKnow(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showFollowRequests) {
    return (
      <FollowRequestsScreen
        onBack={() => {
          setShowFollowRequests(false);
          if (followRequestsFromFollowers) {
            setShowNewFollowers(true);
          } else {
            setShowNotifications(true);
          }
        }}
      />
    );
  }

  if (showMutualFriends) {
    return (
      <MutualFriendsScreen
        onBack={() => {
          setShowMutualFriends(false);
          setShowOtherProfile(true);
        }}
        onMessage={() => {
          setShowMutualFriends(false);
          setShowDirectChat(true);
        }}
        onOpenProfile={() => {
          setShowMutualFriends(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showChangeEmail) {
    return (
      <ChangeEmailScreen
        onBack={() => {
          setShowChangeEmail(false);
          setShowAccountCenter(true);
        }}
        onSendCode={() => {
          setShowChangeEmail(false);
          setShowVerifyEmail(true);
        }}
      />
    );
  }

  if (showProfileVisitors) {
    return (
      <ProfileVisitorsScreen
        onBack={() => setShowProfileVisitors(false)}
        onOpenProfile={() => {
          setShowProfileVisitors(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showConnectedAccounts) {
    return (
      <ConnectedAccountsScreen
        onBack={() => {
          setShowConnectedAccounts(false);
          setShowAccountCenter(true);
        }}
      />
    );
  }

  if (showDownloadData) {
    return (
      <DownloadDataScreen
        onBack={() => {
          setShowDownloadData(false);
          setShowDeleteAccount(true);
        }}
      />
    );
  }

  if (showDeleteAccount) {
    return (
      <DeleteAccountScreen
        onBack={() => {
          setShowDeleteAccount(false);
          setShowHelpStatus(true);
        }}
        onDownloadData={() => {
          setShowDeleteAccount(false);
          setShowDownloadData(true);
        }}
        onDeleteConfirm={() => {
          setShowDeleteAccount(false);
          setAuthStep('login');
        }}
      />
    );
  }

  if (showDeactivateAccount) {
    return (
      <DeactivateAccountScreen
        onBack={() => {
          setShowDeactivateAccount(false);
          setShowHelpStatus(true);
        }}
        onDeactivate={() => {
          setShowDeactivateAccount(false);
          setAuthStep('login');
        }}
      />
    );
  }

  if (showChangePassword) {
    return (
      <ChangePasswordScreen
        onBack={() => {
          setShowChangePassword(false);
          setShowSecuritySessions(true);
        }}
        onUpdate={() => {
          setShowChangePassword(false);
          setShowSecuritySessions(true);
        }}
        onForgotPassword={() => {
          setShowChangePassword(false);
          setAuthStep('forgotPassword');
        }}
      />
    );
  }

  if (showVerifyMobileOtp) {
    return (
      <VerifyMobileOtpScreen
        onBack={() => {
          setShowVerifyMobileOtp(false);
          setShowChangeMobile(true);
        }}
        onConfirm={() => {
          setShowVerifyMobileOtp(false);
          setShowAccountCenter(true);
        }}
      />
    );
  }

  if (showChangeMobile) {
    return (
      <ChangeMobileScreen
        onBack={() => {
          setShowChangeMobile(false);
          setShowAccountCenter(true);
        }}
        onSendOtp={() => {
          setShowChangeMobile(false);
          setShowVerifyMobileOtp(true);
        }}
      />
    );
  }

  if (showVerifyEmail) {
    return (
      <VerifyEmailScreen
        onBack={() => {
          setShowVerifyEmail(false);
          setShowAccountCenter(true);
        }}
        onVerify={() => {
          setShowVerifyEmail(false);
          setShowAccountCenter(true);
        }}
        onEditEmail={() => {
          setShowVerifyEmail(false);
          setShowChangeEmail(true);
        }}
      />
    );
  }

  if (showChangeUsername) {
    return (
      <ChangeUsernameScreen
        onBack={() => {
          setShowChangeUsername(false);
          setShowAccountCenter(true);
        }}
        onSave={() => {
          setShowChangeUsername(false);
          setShowAccountCenter(true);
        }}
      />
    );
  }

  if (showHelpStatus) {
    return (
      <HelpAccountStatusScreen
        onBack={() => {
          setShowHelpStatus(false);
          setShowSettingsHub(true);
        }}
        onReportProblem={() => {
          setShowHelpStatus(false);
          setShowReportProblem(true);
        }}
        onOpenHelpCenter={() => {
          setShowHelpStatus(false);
          setShowHelpCenter(true);
        }}
        onOpenTerms={() => {
          setShowHelpStatus(false);
          setShowTermsConditions(true);
        }}
        onOpenPrivacyPolicy={() => {
          setShowHelpStatus(false);
          setShowPrivacyPolicy(true);
        }}
        onDeactivate={() => {
          setShowHelpStatus(false);
          setShowDeactivateAccount(true);
        }}
        onDelete={() => {
          setShowHelpStatus(false);
          setShowDeleteAccount(true);
        }}
      />
    );
  }

  if (showHiddenWords) {
    return (
      <HiddenWordsScreen
        onBack={() => {
          setShowHiddenWords(false);
          setShowSettingsHub(true);
        }}
      />
    );
  }

  if (showChatBackup) {
    return (
      <ChatBackupScreen
        onBack={() => {
          setShowChatBackup(false);
          setShowDataStorage(true);
        }}
      />
    );
  }

  if (showPlaybackSettings) {
    return (
      <PlaybackSettingsScreen
        onBack={() => {
          setShowPlaybackSettings(false);
          setShowDataStorage(true);
        }}
      />
    );
  }

  if (showVideoQuality) {
    return (
      <VideoQualityScreen
        onBack={() => {
          setShowVideoQuality(false);
          setShowDataStorage(true);
        }}
      />
    );
  }

  if (showDataStorage) {
    return (
      <DataStorageScreen
        onBack={() => {
          setShowDataStorage(false);
          setShowSettingsHub(true);
        }}
        onOpenVideoQuality={() => {
          setShowDataStorage(false);
          setShowVideoQuality(true);
        }}
        onOpenPlaybackSettings={() => {
          setShowDataStorage(false);
          setShowPlaybackSettings(true);
        }}
        onOpenChatBackup={() => {
          setShowDataStorage(false);
          setShowChatBackup(true);
        }}
      />
    );
  }

  if (showAppearance) {
    return (
      <AppearanceLanguageScreen
        onBack={() => {
          setShowAppearance(false);
          setShowSettingsHub(true);
        }}
        onOpenLanguage={() => {
          setShowAppearance(false);
          setShowAppLanguage(true);
        }}
      />
    );
  }

  if (showNotifPrefs) {
    return (
      <NotificationPreferencesScreen
        onBack={() => {
          setShowNotifPrefs(false);
          setShowSettingsHub(true);
        }}
      />
    );
  }

  if (showBlockedRestricted) {
    return (
      <BlockedRestrictedScreen
        onBack={() => {
          setShowBlockedRestricted(false);
          setShowSettingsHub(true);
        }}
        onAddAccount={() => {
          setShowBlockedRestricted(false);
          setShowSearchPeople(true);
        }}
      />
    );
  }

  if (showTwoFactorSettings) {
    return (
      <TwoFactorTermsScreen
        onBack={() => {
          setShowTwoFactorSettings(false);
          setShowSecuritySessions(true);
        }}
        onFinish={() => {
          setShowTwoFactorSettings(false);
          setShowSecuritySessions(true);
        }}
      />
    );
  }

  if (showSecuritySessions) {
    return (
      <SecuritySessionsScreen
        onBack={() => {
          setShowSecuritySessions(false);
          setShowSettingsHub(true);
        }}
        onOpenChangePassword={() => {
          setShowSecuritySessions(false);
          setShowChangePassword(true);
        }}
        onOpenTwoFactor={() => {
          setShowSecuritySessions(false);
          setShowTwoFactorSettings(true);
        }}
      />
    );
  }

  if (showStoryLinkSettings) {
    return (
      <StoryLinkSettingsScreen
        onBack={() => {
          setShowStoryLinkSettings(false);
          setShowCreateStory(true);
        }}
        onDone={() => {
          setShowStoryLinkSettings(false);
          setShowCreateStory(true);
        }}
      />
    );
  }

  if (showStoryMusic) {
    return (
      <StoryMusicScreen
        onClose={() => {
          setShowStoryMusic(false);
          setShowCreateStory(true);
        }}
        onUseTrack={() => {
          setShowStoryMusic(false);
          setShowCreateStory(true);
        }}
      />
    );
  }

  if (showHideStoryFrom) {
    return (
      <HideStoryFromScreen
        onBack={() => {
          setShowHideStoryFrom(false);
          setShowStoryPrivacy(true);
        }}
        onDone={() => {
          setShowHideStoryFrom(false);
          setShowStoryPrivacy(true);
        }}
      />
    );
  }

  if (showEditHighlight) {
    return (
      <EditHighlightScreen
        onBack={() => setShowEditHighlight(false)}
        onDone={() => setShowEditHighlight(false)}
        onDelete={() => setShowEditHighlight(false)}
      />
    );
  }

  if (showCreateHighlight) {
    return (
      <CreateHighlightScreen
        onClose={() => setShowCreateHighlight(false)}
        onCreate={() => setShowCreateHighlight(false)}
      />
    );
  }

  if (showStoryReaction) {
    return (
      <StoryReactionScreen
        onClose={() => {
          setShowStoryReaction(false);
          setShowStoryViewer(true);
        }}
        onWriteReply={() => {
          setShowStoryReaction(false);
          setShowStoryReply(true);
        }}
      />
    );
  }

  if (showStoryReply) {
    return (
      <StoryReplyScreen
        onClose={() => {
          setShowStoryReply(false);
          setShowStoryViewer(true);
        }}
        onSend={() => {
          setShowStoryReply(false);
          setShowDirectChat(true);
        }}
      />
    );
  }

  if (showStoryPrivacy) {
    return (
      <StoryPrivacyScreen
        onBack={() => {
          setShowStoryPrivacy(false);
          setShowPrivacyControls(true);
        }}
        onOpenHideFrom={() => {
          setShowStoryPrivacy(false);
          setShowHideStoryFrom(true);
        }}
      />
    );
  }

  if (showPrivacyControls) {
    return (
      <PrivacyControlsScreen
        onBack={() => {
          setShowPrivacyControls(false);
          setShowSettingsHub(true);
        }}
        onOpenComments={() => {
          setShowPrivacyControls(false);
          setShowCommentControls(true);
        }}
        onOpenTags={() => {
          setShowPrivacyControls(false);
          setShowWhoCanTagMe(true);
        }}
        onOpenStoryPrivacy={() => {
          setShowPrivacyControls(false);
          setShowStoryPrivacy(true);
        }}
      />
    );
  }

  if (showAccountCenter) {
    return (
      <AccountCenterScreen
        onBack={() => {
          setShowAccountCenter(false);
          setShowSettingsHub(true);
        }}
        onEditEmail={() => {
          setShowAccountCenter(false);
          setShowChangeEmail(true);
        }}
        onEditPhone={() => {
          setShowAccountCenter(false);
          setShowChangeMobile(true);
        }}
        onEditUsername={() => {
          setShowAccountCenter(false);
          setShowChangeUsername(true);
        }}
        onOpenConnectedAccounts={() => {
          setShowAccountCenter(false);
          setShowConnectedAccounts(true);
        }}
      />
    );
  }

  if (showSettingsHub) {
    return (
      <SettingsHubScreen
        onBack={() => setShowSettingsHub(false)}
        onOpenAccountCenter={() => {
          setShowSettingsHub(false);
          setShowAccountCenter(true);
        }}
        onOpenPrivacy={() => {
          setShowSettingsHub(false);
          setShowPrivacyControls(true);
        }}
        onOpenSecurity={() => {
          setShowSettingsHub(false);
          setShowSecuritySessions(true);
        }}
        onOpenBlocked={() => {
          setShowSettingsHub(false);
          setShowBlockedRestricted(true);
        }}
        onOpenHiddenWords={() => {
          setShowSettingsHub(false);
          setShowHiddenWords(true);
        }}
        onOpenNotifications={() => {
          setShowSettingsHub(false);
          setShowNotifPrefs(true);
        }}
        onOpenAppearance={() => {
          setShowSettingsHub(false);
          setShowAppearance(true);
        }}
        onOpenDataStorage={() => {
          setShowSettingsHub(false);
          setShowDataStorage(true);
        }}
        onOpenHelp={() => {
          setShowSettingsHub(false);
          setShowHelpStatus(true);
        }}
        onOpenLikes={() => {
          setShowSettingsHub(false);
          setShowLikesNotifs(true);
        }}
        onOpenComments={() => {
          setShowSettingsHub(false);
          setShowCommentsNotifs(true);
        }}
        onOpenNewFollowers={() => {
          setShowSettingsHub(false);
          setShowNewFollowers(true);
        }}
        onOpenMentions={() => {
          setShowSettingsHub(false);
          setShowMentionsNotifs(true);
        }}
        onOpenBirthdays={() => {
          setShowSettingsHub(false);
          setShowBirthdays(true);
        }}
        onOpenLiveAlerts={() => {
          setShowSettingsHub(false);
          setShowLiveAlerts(true);
        }}
        onOpenSavedReels={() => {
          setShowSettingsHub(false);
          setShowSavedReels(true);
        }}
        onOpenSavedVideos={() => {
          setShowSettingsHub(false);
          setShowSavedVideos(true);
        }}
        onOpenMyCollections={() => {
          setShowSettingsHub(false);
          setShowMyCollections(true);
        }}
        onOpenCommunities={() => {
          setShowSettingsHub(false);
          setShowCommunities(true);
        }}
        onOpenRoute={(route) => {
          setShowSettingsHub(false);
          const map: Record<string, (v: boolean) => void> = {
            appLanguage: setShowAppLanguage,
            themeSelection: setShowThemeSelection,
            dataSaver: setShowDataSaver,
            mediaAutoDownload: setShowMediaAutoDownload,
            uploadQuality: setShowUploadQuality,
            accessibility: setShowAccessibility,
            storageManagement: setShowStorageManagement,
            pushSettings: setShowPushSettings,
            inAppAlerts: setShowInAppAlerts,
            feedPreferences: setShowFeedPreferences,
            feedStates: setShowFeedStates,
            forYouFeed: setShowForYouFeed,
            latestFeed: setShowLatestFeed,
            likedPosts: setShowLikedPosts,
            savedPosts: setShowSavedPosts,
            recentlyViewed: setShowRecentlyViewed,
            recentlyDeleted: setShowRecentlyDeleted,
            archive: setShowArchive,
            favorites: setShowFavorites,
            audienceLists: setShowAudienceLists,
            reelInsights: setShowReelInsights,
            templatesEffects: setShowTemplatesEffects,
            privacyCheckup: setShowPrivacyCheckup,
            whoCanTagMe: setShowWhoCanTagMe,
            whoCanMentionMe: setShowWhoCanMentionMe,
            whoCanMessageMe: setShowWhoCanMessageMe,
            commentControls: setShowCommentControls,
            sensitiveContent: setShowSensitiveContent,
            reportHistory: setShowReportHistory,
            appealSubmitted: setShowAppealSubmitted,
            loginActivity: setShowLoginActivity,
            deviceManagement: setShowDeviceManagement,
            loginAlerts: setShowLoginAlerts,
            locationPermissions: setShowLocationPermissions,
            cameraPermissions: setShowCameraPermissions,
            microphonePermissions: setShowMicrophonePermissions,
            contactsSync: setShowContactsSync,
            calendarSync: setShowCalendarSync,
            earningsDashboard: setShowEarningsDashboard,
            eligibilityStatus: setShowEligibilityStatus,
            partnershipRequests: setShowPartnershipRequests,
            adManager: setShowAdManager,
            livePreview: setShowLivePreview,
            liveAnalytics: setShowLiveAnalytics,
            liveGiftsHistory: setShowLiveGiftsHistory,
            liveReport: setShowLiveReport,
            helpCenter: setShowHelpCenter,
            feedback: setShowFeedback,
            bugReport: setShowBugReport,
            featureRequest: setShowFeatureRequest,
            communityGuidelines: setShowCommunityGuidelines,
            termsConditions: setShowTermsConditions,
            privacyPolicy: setShowPrivacyPolicy,
            aboutApp: setShowAboutApp,
            rateApp: setShowRateApp,
            shareApp: setShowShareApp,
          };
          map[route]?.(true);
        }}
        onLogout={() => {
          setShowSettingsHub(false);
          setAuthStep('login');
        }}
      />
    );
  }

  if (showLocationDetail) {
    return (
      <LocationDetailScreen
        onBack={() => {
          setShowLocationDetail(false);
          setShowSearchPlaces(true);
        }}
        onOpenPost={() => {
          setShowLocationDetail(false);
          setShowPostDetail(true);
        }}
        onOpenMap={() => {
          setShowLocationDetail(false);
          setShowLocationExplore(true);
        }}
      />
    );
  }

  if (showSearchPlaces) {
    return (
      <SearchPlacesResultsScreen
        onBack={() => {
          setShowSearchPlaces(false);
          setShowActiveSearch(true);
        }}
        onOpenPeople={() => {
          setShowSearchPlaces(false);
          setShowSearchPeople(true);
        }}
        onOpenPosts={() => {
          setShowSearchPlaces(false);
          setShowSearchPosts(true);
        }}
        onOpenHashtags={() => {
          setShowSearchPlaces(false);
          setShowSearchHashtags(true);
        }}
        onOpenAudio={() => {
          setShowSearchPlaces(false);
          setShowSearchAudio(true);
        }}
        onOpenLocation={() => {
          setShowSearchPlaces(false);
          setShowLocationDetail(true);
        }}
      />
    );
  }

  if (showSearchAudio) {
    return (
      <SearchAudioResultsScreen
        onBack={() => {
          setShowSearchAudio(false);
          setShowActiveSearch(true);
        }}
        onOpenPeople={() => {
          setShowSearchAudio(false);
          setShowSearchPeople(true);
        }}
        onOpenPosts={() => {
          setShowSearchAudio(false);
          setShowSearchPosts(true);
        }}
        onOpenHashtags={() => {
          setShowSearchAudio(false);
          setShowSearchHashtags(true);
        }}
        onOpenPlaces={() => {
          setShowSearchAudio(false);
          setShowSearchPlaces(true);
        }}
        onOpenAudio={() => {
          setShowSearchAudio(false);
          setShowOriginalAudio(true);
        }}
      />
    );
  }

  if (showSearchHashtags) {
    return (
      <SearchHashtagsResultsScreen
        onBack={() => {
          setShowSearchHashtags(false);
          setShowActiveSearch(true);
        }}
        onOpenPeople={() => {
          setShowSearchHashtags(false);
          setShowSearchPeople(true);
        }}
        onOpenPosts={() => {
          setShowSearchHashtags(false);
          setShowSearchPosts(true);
        }}
        onOpenAudio={() => {
          setShowSearchHashtags(false);
          setShowSearchAudio(true);
        }}
        onOpenPlaces={() => {
          setShowSearchHashtags(false);
          setShowSearchPlaces(true);
        }}
        onOpenHashtag={() => {
          setShowSearchHashtags(false);
          setShowHashtagDetail(true);
        }}
      />
    );
  }

  if (showSearchPosts) {
    return (
      <SearchPostsResultsScreen
        onBack={() => {
          setShowSearchPosts(false);
          setShowActiveSearch(true);
        }}
        onOpenPeople={() => {
          setShowSearchPosts(false);
          setShowSearchPeople(true);
        }}
        onOpenHashtags={() => {
          setShowSearchPosts(false);
          setShowSearchHashtags(true);
        }}
        onOpenAudio={() => {
          setShowSearchPosts(false);
          setShowSearchAudio(true);
        }}
        onOpenPlaces={() => {
          setShowSearchPosts(false);
          setShowSearchPlaces(true);
        }}
        onOpenPost={() => {
          setShowSearchPosts(false);
          setShowPostDetail(true);
        }}
        onOpenProfile={() => {
          setShowSearchPosts(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showSearchPeople) {
    return (
      <SearchPeopleResultsScreen
        onBack={() => {
          setShowSearchPeople(false);
          setShowActiveSearch(true);
        }}
        onOpenPosts={() => {
          setShowSearchPeople(false);
          setShowSearchPosts(true);
        }}
        onOpenHashtags={() => {
          setShowSearchPeople(false);
          setShowSearchHashtags(true);
        }}
        onOpenAudio={() => {
          setShowSearchPeople(false);
          setShowSearchAudio(true);
        }}
        onOpenPlaces={() => {
          setShowSearchPeople(false);
          setShowSearchPlaces(true);
        }}
        onOpenProfile={() => {
          setShowSearchPeople(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showTrendingCreators) {
    return (
      <TrendingCreatorsScreen
        onBack={() => {
          setShowTrendingCreators(false);
          setShowActiveSearch(true);
        }}
        onOpenProfile={() => {
          setShowTrendingCreators(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showTrendingReels) {
    return (
      <TrendingReelsScreen
        onBack={() => {
          setShowTrendingReels(false);
          setShowActiveSearch(true);
        }}
        onOpenReel={() => {
          setShowTrendingReels(false);
          setShowReelDetail(true);
        }}
      />
    );
  }

  if (showTrendingHashtags) {
    return (
      <TrendingHashtagsScreen
        onBack={() => {
          setShowTrendingHashtags(false);
          setShowActiveSearch(true);
        }}
        onOpenHashtag={() => {
          setShowTrendingHashtags(false);
          setShowHashtagDetail(true);
        }}
      />
    );
  }

  if (showSearchStates) {
    return (
      <SearchStatesScreen
        onBack={() => {
          setShowSearchStates(false);
          setShowActiveSearch(true);
        }}
        onResetFilters={() => {
          setShowSearchStates(false);
          setShowSearchFilters(true);
        }}
        onExploreTrending={() => {
          setShowSearchStates(false);
          setShowTrendingCurated(true);
        }}
        onRetry={() => {
          setShowSearchStates(false);
          setShowSearchResults(true);
        }}
      />
    );
  }

  if (showSearchFilters) {
    return (
      <SearchFiltersScreen
        onClose={() => {
          setShowSearchFilters(false);
          setShowSearchResults(true);
        }}
        onApply={() => {
          setShowSearchFilters(false);
          setShowSearchResults(true);
        }}
      />
    );
  }

  if (showVisualSearch) {
    return (
      <VisualAudioSearchScreen
        onClose={() => {
          setShowVisualSearch(false);
          setShowActiveSearch(true);
        }}
        onOpenPost={() => {
          setShowVisualSearch(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showTrendingCurated) {
    return (
      <TrendingCuratedScreen
        onBack={() => setShowTrendingCurated(false)}
        onOpenHashtag={() => {
          setShowTrendingCurated(false);
          setShowHashtagDetail(true);
        }}
        onOpenCollection={() => {
          setShowTrendingCurated(false);
          setShowExploreSearch(true);
        }}
      />
    );
  }

  if (showLocationExplore) {
    return (
      <LocationExploreScreen
        onBack={() => {
          setShowLocationExplore(false);
          setShowActiveSearch(true);
        }}
        onOpenPost={() => {
          setShowLocationExplore(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showHashtagDetail) {
    return (
      <HashtagDetailScreen
        onBack={() => {
          setShowHashtagDetail(false);
          setShowActiveSearch(true);
        }}
        onOpenPost={() => {
          setShowHashtagDetail(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showSearchResults) {
    return (
      <SearchResultsScreen
        onBack={() => {
          setShowSearchResults(false);
          setShowActiveSearch(true);
        }}
        onOpenProfile={() => {
          setShowSearchResults(false);
          setShowOtherProfile(true);
        }}
        onOpenPost={() => {
          setShowSearchResults(false);
          setShowPostDetail(true);
        }}
        onOpenFilters={() => {
          setShowSearchResults(false);
          setShowSearchFilters(true);
        }}
      />
    );
  }

  if (showActiveSearch) {
    return (
      <ActiveSearchScreen
        onBack={() => setShowActiveSearch(false)}
        onOpenProfile={() => {
          setShowActiveSearch(false);
          setShowOtherProfile(true);
        }}
        onOpenExplore={() => {
          setShowActiveSearch(false);
          setShowVisualSearch(true);
        }}
        onOpenResults={() => {
          setShowActiveSearch(false);
          setShowSearchResults(true);
        }}
        onOpenHashtag={() => {
          setShowActiveSearch(false);
          setShowHashtagDetail(true);
        }}
        onOpenLocation={() => {
          setShowActiveSearch(false);
          setShowLocationDetail(true);
        }}
        onOpenStates={() => {
          setShowActiveSearch(false);
          setShowSearchStates(true);
        }}
        onOpenTrendingHashtags={() => {
          setShowActiveSearch(false);
          setShowTrendingHashtags(true);
        }}
        onOpenTrendingReels={() => {
          setShowActiveSearch(false);
          setShowTrendingReels(true);
        }}
        onOpenTrendingCreators={() => {
          setShowActiveSearch(false);
          setShowTrendingCreators(true);
        }}
        onOpenPeopleResults={() => {
          setShowActiveSearch(false);
          setShowSearchPeople(true);
        }}
        onOpenPostsResults={() => {
          setShowActiveSearch(false);
          setShowSearchPosts(true);
        }}
        onOpenHashtagsResults={() => {
          setShowActiveSearch(false);
          setShowSearchHashtags(true);
        }}
        onOpenAudioResults={() => {
          setShowActiveSearch(false);
          setShowSearchAudio(true);
        }}
        onOpenPlacesResults={() => {
          setShowActiveSearch(false);
          setShowSearchPlaces(true);
        }}
      />
    );
  }

  if (showExploreSearch) {
    return (
      <ExploreSearchScreen
        onBack={() => {
          setShowExploreSearch(false);
          setShowTrendingCurated(true);
        }}
        onViewPost={() => {
          setShowExploreSearch(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showInAppAlerts) {
    return (
      <InAppAlertsScreen
        onBack={() => {
          setShowInAppAlerts(false);
          setShowNotifPrefs(true);
        }}
      />
    );
  }

  if (showEmailSettings) {
    return (
      <EmailNotificationSettingsScreen
        onBack={() => {
          setShowEmailSettings(false);
          setShowNotifPrefs(true);
        }}
        onChangeEmail={() => {
          setShowEmailSettings(false);
          setShowChangeEmail(true);
        }}
      />
    );
  }

  if (showPushSettings) {
    return (
      <PushNotificationSettingsScreen
        onBack={() => {
          setShowPushSettings(false);
          setShowNotifPrefs(true);
        }}
      />
    );
  }

  if (showEventReminders) {
    return (
      <EventRemindersScreen
        onBack={() => {
          setShowEventReminders(false);
          setShowEventDetail(true);
        }}
        onSave={() => {
          setShowEventReminders(false);
          setShowEventDetail(true);
        }}
      />
    );
  }

  if (showEventParticipants) {
    return (
      <EventParticipantsScreen
        onBack={() => {
          setShowEventParticipants(false);
          setShowEventDetail(true);
        }}
        onMessage={() => {
          setShowEventParticipants(false);
          setShowDirectChat(true);
        }}
        onOpenProfile={() => {
          setShowEventParticipants(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showCreateEvent) {
    return (
      <CreateEventScreen
        onClose={() => {
          setShowCreateEvent(false);
          setShowEvents(true);
        }}
        onPublish={() => {
          setShowCreateEvent(false);
          setShowEventDetail(true);
        }}
      />
    );
  }

  if (showEventDetail) {
    return (
      <EventDetailScreen
        onBack={() => {
          setShowEventDetail(false);
          setShowEvents(true);
        }}
        onOpenHost={() => {
          setShowEventDetail(false);
          setShowEventParticipants(true);
        }}
        onOpenReminders={() => {
          setShowEventDetail(false);
          setShowEventReminders(true);
        }}
      />
    );
  }

  if (showEvents) {
    return (
      <EventsScreen
        onBack={() => {
          setShowEvents(false);
          setShowCommunityDetail(true);
        }}
        onCreateEvent={() => {
          setShowEvents(false);
          setShowCreateEvent(true);
        }}
        onOpenEvent={() => {
          setShowEvents(false);
          setShowEventDetail(true);
        }}
      />
    );
  }

  if (showCommunityInvite) {
    return (
      <CommunityInviteScreen
        onBack={() => {
          setShowCommunityInvite(false);
          setShowCommunityDetail(true);
        }}
      />
    );
  }

  if (showPollResults) {
    return (
      <PollResultsScreen
        onBack={() => {
          setShowPollResults(false);
          setShowCommunityFeed(true);
        }}
        onOpenProfile={() => {
          setShowPollResults(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showCreatePoll) {
    return (
      <CreatePollScreen
        onClose={() => {
          setShowCreatePoll(false);
          setShowCommunityFeed(true);
        }}
        onPost={() => {
          setShowCreatePoll(false);
          setShowPollResults(true);
        }}
      />
    );
  }

  if (showCommunityFeed) {
    return (
      <CommunityFeedScreen
        onBack={() => {
          setShowCommunityFeed(false);
          setShowCommunityDetail(true);
        }}
        onCreatePost={() => {
          setShowCommunityFeed(false);
          setShowCreatePoll(true);
        }}
        onOpenComments={() => {
          setShowCommunityFeed(false);
          setShowComments(true);
        }}
      />
    );
  }

  if (showCommunitySettings) {
    return (
      <CommunitySettingsScreen
        onBack={() => {
          setShowCommunitySettings(false);
          setShowCommunityAdmin(true);
        }}
        onLeave={() => {
          setShowCommunitySettings(false);
          setShowCommunities(true);
        }}
      />
    );
  }

  if (showCommunityRequests) {
    return (
      <CommunityRequestsScreen
        onBack={() => {
          setShowCommunityRequests(false);
          setShowCommunityAdmin(true);
        }}
      />
    );
  }

  if (showCommunityAdmin) {
    return (
      <CommunityAdminScreen
        onBack={() => {
          setShowCommunityAdmin(false);
          setShowCommunityDetail(true);
        }}
        onOpenRequests={() => {
          setShowCommunityAdmin(false);
          setShowCommunityRequests(true);
        }}
        onOpenModerators={() => {
          setShowCommunityAdmin(false);
          setShowCommunityMembers(true);
        }}
        onOpenRules={() => {
          setShowCommunityAdmin(false);
          setShowCommunityRules(true);
        }}
        onOpenSettings={() => {
          setShowCommunityAdmin(false);
          setShowCommunitySettings(true);
        }}
      />
    );
  }

  if (showCommunityMembers) {
    return (
      <CommunityMembersScreen
        onBack={() => {
          setShowCommunityMembers(false);
          setShowCommunityDetail(true);
        }}
        onMessage={() => {
          setShowCommunityMembers(false);
          setShowDirectChat(true);
        }}
        onOpenProfile={() => {
          setShowCommunityMembers(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showCommunityRules) {
    return (
      <CommunityRulesScreen
        onBack={() => {
          setShowCommunityRules(false);
          setShowCommunityDetail(true);
        }}
      />
    );
  }

  if (showCreateCommunity) {
    return (
      <CreateCommunityScreen
        onClose={() => {
          setShowCreateCommunity(false);
          setShowCommunities(true);
        }}
        onCreate={() => {
          setShowCreateCommunity(false);
          setShowCommunityDetail(true);
        }}
      />
    );
  }

  if (showCommunityDetail) {
    return (
      <CommunityDetailScreen
        onBack={() => {
          setShowCommunityDetail(false);
          setShowCommunities(true);
        }}
        onOpenRules={() => {
          setShowCommunityDetail(false);
          setShowCommunityRules(true);
        }}
        onPost={() => {
          setShowCommunityDetail(false);
          setShowCommunityFeed(true);
        }}
        onInvite={() => {
          setShowCommunityDetail(false);
          setShowCommunityInvite(true);
        }}
        onOpenMembers={() => {
          setShowCommunityDetail(false);
          setShowCommunityMembers(true);
        }}
        onOpenEvents={() => {
          setShowCommunityDetail(false);
          setShowEvents(true);
        }}
        onOpenAdmin={() => {
          setShowCommunityDetail(false);
          setShowCommunityAdmin(true);
        }}
      />
    );
  }

  if (showCommunities) {
    return (
      <CommunitiesScreen
        onBack={() => {
          setShowCommunities(false);
          setShowSettingsHub(true);
        }}
        onCreateCommunity={() => {
          setShowCommunities(false);
          setShowCreateCommunity(true);
        }}
        onOpenCommunity={() => {
          setShowCommunities(false);
          setShowCommunityDetail(true);
        }}
      />
    );
  }

  if (showCollectionDetail) {
    return (
      <CollectionDetailScreen
        onBack={() => {
          setShowCollectionDetail(false);
          setShowMyCollections(true);
        }}
        onEdit={() => {
          setShowCollectionDetail(false);
          setShowEditCollection(true);
        }}
        onOpenPost={() => {
          setShowCollectionDetail(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showEditCollection) {
    return (
      <EditCollectionScreen
        onBack={() => {
          setShowEditCollection(false);
          setShowCollectionDetail(true);
        }}
        onSave={() => {
          setShowEditCollection(false);
          setShowCollectionDetail(true);
        }}
        onDelete={() => {
          setShowEditCollection(false);
          setShowMyCollections(true);
        }}
      />
    );
  }

  if (showMyCollections) {
    return (
      <MyCollectionsScreen
        onBack={() => {
          setShowMyCollections(false);
          setShowSettingsHub(true);
        }}
        onOpenReels={() => {
          setShowMyCollections(false);
          setShowSavedReels(true);
        }}
        onOpenAudio={() => {
          setShowMyCollections(false);
          setShowSavedAudio(true);
        }}
        onOpenCollection={() => {
          setShowMyCollections(false);
          setShowCollectionDetail(true);
        }}
      />
    );
  }

  if (showSavedVideos) {
    return (
      <SavedVideosScreen
        onBack={() => {
          setShowSavedVideos(false);
          setShowSettingsHub(true);
        }}
        onOpenVideo={() => {
          setShowSavedVideos(false);
          setShowReelDetail(true);
        }}
      />
    );
  }

  if (showSavedReels) {
    return (
      <SavedReelsScreen
        onBack={() => {
          setShowSavedReels(false);
          setShowSettingsHub(true);
        }}
        onOpenReel={() => {
          setShowSavedReels(false);
          setShowReelDetail(true);
        }}
      />
    );
  }

  if (showLiveAlerts) {
    return (
      <LiveAlertsScreen
        onBack={() => {
          setShowLiveAlerts(false);
          setShowSettingsHub(true);
        }}
        onJoinLive={() => {
          setShowLiveAlerts(false);
          setShowReelDetail(true);
        }}
        onWatchReplay={() => {
          setShowLiveAlerts(false);
          setShowReelDetail(true);
        }}
        onOpenProfile={() => {
          setShowLiveAlerts(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showBirthdays) {
    return (
      <BirthdaysScreen
        onBack={() => {
          setShowBirthdays(false);
          setShowSettingsHub(true);
        }}
        onOpenProfile={() => {
          setShowBirthdays(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showMentionsNotifs) {
    return (
      <MentionsNotificationsScreen
        onBack={() => {
          setShowMentionsNotifs(false);
          setShowSettingsHub(true);
        }}
        onAddToStory={() => {
          setShowMentionsNotifs(false);
          setShowCreateStory(true);
        }}
        onOpenProfile={() => {
          setShowMentionsNotifs(false);
          setShowOtherProfile(true);
        }}
        onOpenPost={() => {
          setShowMentionsNotifs(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showNewFollowers) {
    return (
      <NewFollowersScreen
        onBack={() => {
          setShowNewFollowers(false);
          setShowSettingsHub(true);
        }}
        onOpenFollowRequests={() => {
          setShowNewFollowers(false);
          setFollowRequestsFromFollowers(true);
          setShowFollowRequests(true);
        }}
        onOpenProfile={() => {
          setShowNewFollowers(false);
          setShowOtherProfile(true);
        }}
        onMessage={() => {
          setShowNewFollowers(false);
          setShowDirectChat(true);
        }}
      />
    );
  }

  if (showCommentsNotifs) {
    return (
      <CommentsNotificationsScreen
        onBack={() => {
          setShowCommentsNotifs(false);
          setShowNotifications(true);
        }}
        onReply={() => {
          setShowCommentsNotifs(false);
          setShowComments(true);
        }}
        onOpenProfile={() => {
          setShowCommentsNotifs(false);
          setShowOtherProfile(true);
        }}
        onOpenPost={() => {
          setShowCommentsNotifs(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showLikesNotifs) {
    return (
      <LikesNotificationsScreen
        onBack={() => {
          setShowLikesNotifs(false);
          setShowSettingsHub(true);
        }}
        onOpenProfile={() => {
          setShowLikesNotifs(false);
          setShowOtherProfile(true);
        }}
        onOpenPost={() => {
          setShowLikesNotifs(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showNotifications) {
    return (
      <NotificationsScreen
        onBack={() => setShowNotifications(false)}
        onOpenFollowRequests={() => {
          setShowNotifications(false);
          setFollowRequestsFromFollowers(false);
          setShowFollowRequests(true);
        }}
        onOpenProfile={() => {
          setShowNotifications(false);
          setShowOtherProfile(true);
        }}
        onOpenPost={() => {
          setShowNotifications(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showFeedPreferences) {
    return (
      <FeedPreferencesScreen onBack={() => setShowFeedPreferences(false)} />
    );
  }

  if (showFeedStates) {
    return <FeedStatesScreen onBack={() => setShowFeedStates(false)} />;
  }

  if (showForYouFeed) {
    return (
      <ForYouFeedScreen
        onOpenComments={() => setShowComments(true)}
      />
    );
  }

  if (showLatestFeed) {
    return <LatestFeedScreen />;
  }

  if (showLikedPosts) {
    return <LikedPostsScreen onBack={() => setShowLikedPosts(false)} />;
  }

  if (showRecentlyViewed) {
    return <RecentlyViewedScreen onBack={() => setShowRecentlyViewed(false)} />;
  }

  if (showSavedPosts) {
    return <SavedPostsScreen onBack={() => setShowSavedPosts(false)} />;
  }

  if (showArchive) {
    return <ArchiveScreen onBack={() => setShowArchive(false)} />;
  }

  if (showAudienceLists) {
    return <AudienceListsScreen onBack={() => setShowAudienceLists(false)} />;
  }

  if (showReelInsights) {
    return <ReelInsightsScreen onBack={() => setShowReelInsights(false)} />;
  }

  if (showTemplatesEffects) {
    return (
      <TemplatesEffectsScreen onBack={() => setShowTemplatesEffects(false)} />
    );
  }

  if (showShareApp) {
    return (
      <ShareAppScreen
        onBack={() => {
          setShowShareApp(false);
          setShowSettingsHub(true);
        }}
        onOpenQr={() => {
          setShowShareApp(false);
          setShowShareQr(true);
        }}
      />
    );
  }

  if (showRateApp) {
    return (
      <RateAppScreen
        onBack={() => {
          setShowRateApp(false);
          setShowSettingsHub(true);
        }}
        onSubmit={() => {
          setShowRateApp(false);
          setShowSettingsHub(true);
        }}
      />
    );
  }

  if (showWhatsNew) {
    return (
      <WhatsNewScreen
        onBack={() => {
          setShowWhatsNew(false);
          setShowAboutApp(true);
        }}
      />
    );
  }

  if (showAboutApp) {
    return (
      <AboutAppScreen
        onBack={() => setShowAboutApp(false)}
        onOpenWhatsNew={() => {
          setShowAboutApp(false);
          setShowWhatsNew(true);
        }}
        onOpenVersion={() => {
          setShowAboutApp(false);
          setShowAppVersion(true);
        }}
        onOpenGuidelines={() => {
          setShowAboutApp(false);
          setShowCommunityGuidelines(true);
        }}
        onOpenTerms={() => {
          setShowAboutApp(false);
          setShowTermsConditions(true);
        }}
      />
    );
  }

  if (showCalendarSync) {
    return (
      <CalendarSyncScreen
        onBack={() => setShowCalendarSync(false)}
        onSave={() => setShowCalendarSync(false)}
      />
    );
  }

  if (showContactsSync) {
    return (
      <ContactsSyncScreen onBack={() => setShowContactsSync(false)} />
    );
  }

  if (showCameraPermissions) {
    return (
      <CameraPermissionsScreen
        onBack={() => setShowCameraPermissions(false)}
      />
    );
  }

  if (showMicrophonePermissions) {
    return (
      <MicrophonePermissionsScreen
        onBack={() => setShowMicrophonePermissions(false)}
      />
    );
  }

  if (showLocationPermissions) {
    return (
      <LocationPermissionsScreen
        onBack={() => setShowLocationPermissions(false)}
      />
    );
  }

  if (showCacheManagement) {
    return (
      <CacheManagementScreen
        onBack={() => {
          setShowCacheManagement(false);
          setShowStorageManagement(true);
        }}
      />
    );
  }

  if (showStorageManagement) {
    return (
      <StorageManagementScreen
        onBack={() => setShowStorageManagement(false)}
        onOpenCache={() => {
          setShowStorageManagement(false);
          setShowCacheManagement(true);
        }}
      />
    );
  }

  if (showFontSize) {
    return (
      <FontSizeSettingsScreen
        onBack={() => {
          setShowFontSize(false);
          setShowAccessibility(true);
        }}
        onApply={() => {
          setShowFontSize(false);
          setShowAccessibility(true);
        }}
      />
    );
  }

  if (showAccessibility) {
    return (
      <AccessibilitySettingsScreen
        onBack={() => setShowAccessibility(false)}
        onOpenFontSize={() => {
          setShowAccessibility(false);
          setShowFontSize(true);
        }}
      />
    );
  }

  if (showUploadQuality) {
    return (
      <UploadQualityScreen onBack={() => setShowUploadQuality(false)} />
    );
  }

  if (showMediaAutoDownload) {
    return (
      <MediaAutoDownloadScreen
        onBack={() => setShowMediaAutoDownload(false)}
      />
    );
  }

  if (showDataSaver) {
    return <DataSaverScreen onBack={() => setShowDataSaver(false)} />;
  }

  if (showThemeSelection) {
    return (
      <ThemeSelectionScreen onBack={() => setShowThemeSelection(false)} />
    );
  }

  if (showAppLanguage) {
    return (
      <AppLanguageScreen
        onBack={() => setShowAppLanguage(false)}
        onSave={() => setShowAppLanguage(false)}
      />
    );
  }

  if (showAppVersion) {
    return (
      <AppVersionScreen
        onBack={() => {
          setShowAppVersion(false);
          setShowHelpCenter(true);
        }}
      />
    );
  }

  if (showFeatureRequest) {
    return (
      <FeatureRequestScreen
        onBack={() => {
          setShowFeatureRequest(false);
          setShowHelpCenter(true);
        }}
        onSubmit={() => {
          setShowFeatureRequest(false);
          setShowHelpCenter(true);
        }}
      />
    );
  }

  if (showBugReport) {
    return (
      <BugReportScreen
        onBack={() => {
          setShowBugReport(false);
          setShowHelpCenter(true);
        }}
        onSubmit={() => {
          setShowBugReport(false);
          setShowHelpCenter(true);
        }}
      />
    );
  }

  if (showReportProblem) {
    return (
      <ReportProblemScreen
        onBack={() => {
          setShowReportProblem(false);
          setShowHelpCenter(true);
        }}
        onSubmit={() => {
          setShowReportProblem(false);
          setShowHelpCenter(true);
        }}
      />
    );
  }

  if (showFeedback) {
    return (
      <FeedbackScreen
        onBack={() => {
          setShowFeedback(false);
          setShowHelpCenter(true);
        }}
        onSubmit={() => {
          setShowFeedback(false);
          setShowHelpCenter(true);
        }}
      />
    );
  }

  if (showTicketDetail) {
    return (
      <SupportTicketDetailScreen
        onBack={() => {
          setShowTicketDetail(false);
          setShowMyTickets(true);
        }}
      />
    );
  }

  if (showMyTickets) {
    return (
      <MySupportTicketsScreen
        onBack={() => {
          setShowMyTickets(false);
          setShowHelpCenter(true);
        }}
        onCreateTicket={() => {
          setShowMyTickets(false);
          setShowCreateTicket(true);
        }}
        onSelectTicket={() => {
          setShowMyTickets(false);
          setShowTicketDetail(true);
        }}
      />
    );
  }

  if (showCreateTicket) {
    return (
      <CreateSupportTicketScreen
        onBack={() => {
          setShowCreateTicket(false);
          setShowContactSupport(true);
        }}
        onSubmit={() => {
          setShowCreateTicket(false);
          setShowContactSupport(true);
        }}
      />
    );
  }

  if (showFaq) {
    return (
      <FaqScreen
        onBack={() => {
          setShowFaq(false);
          setShowHelpCenter(true);
        }}
        onAskSupport={() => {
          setShowFaq(false);
          setShowContactSupport(true);
        }}
      />
    );
  }

  if (showContactSupport) {
    return (
      <ContactSupportScreen
        onBack={() => {
          setShowContactSupport(false);
          setShowHelpCenter(true);
        }}
        onSubmitTicket={() => {
          setShowContactSupport(false);
          setShowCreateTicket(true);
        }}
        onOpenSecurity={() => {
          setShowContactSupport(false);
          setShowLoginActivity(true);
        }}
        onOpenPayouts={() => {
          setShowContactSupport(false);
          setShowPayoutSettings(true);
        }}
      />
    );
  }

  if (showHelpCenter) {
    return (
      <HelpCenterScreen
        onBack={() => setShowHelpCenter(false)}
        onContactUs={() => {
          setShowHelpCenter(false);
          setShowContactSupport(true);
        }}
        onOpenFaq={() => {
          setShowHelpCenter(false);
          setShowFaq(true);
        }}
        onOpenTickets={() => {
          setShowHelpCenter(false);
          setShowMyTickets(true);
        }}
        onReportProblem={() => {
          setShowHelpCenter(false);
          setShowReportProblem(true);
        }}
        onOpenTagPrivacy={() => {
          setShowHelpCenter(false);
          setShowWhoCanTagMe(true);
        }}
      />
    );
  }

  if (showPrivacyPolicy) {
    return (
      <PrivacyPolicyScreen onBack={() => setShowPrivacyPolicy(false)} />
    );
  }

  if (showTermsConditions) {
    return (
      <TermsConditionsScreen onBack={() => setShowTermsConditions(false)} />
    );
  }

  if (showCommunityGuidelines) {
    return (
      <CommunityGuidelinesScreen
        onBack={() => setShowCommunityGuidelines(false)}
      />
    );
  }

  if (showAppealSubmitted) {
    return (
      <AppealSubmittedScreen
        onClose={() => {
          setShowAppealSubmitted(false);
          setShowReportHistory(true);
        }}
      />
    );
  }

  if (showReportHistory) {
    return (
      <ReportHistoryScreen
        onBack={() => {
          setShowReportHistory(false);
          setShowPrivacyCheckup(true);
        }}
      />
    );
  }

  if (showSensitiveContent) {
    return (
      <SensitiveContentScreen
        onBack={() => {
          setShowSensitiveContent(false);
          setShowPrivacyCheckup(true);
        }}
        onConfirm={() => {
          setShowSensitiveContent(false);
          setShowPrivacyCheckup(true);
        }}
      />
    );
  }

  if (showCommentControls) {
    return (
      <CommentControlsScreen
        onBack={() => {
          setShowCommentControls(false);
          setShowPrivacyCheckup(true);
        }}
      />
    );
  }

  if (showWhoCanMessageMe) {
    return (
      <WhoCanMessageMeScreen
        onBack={() => {
          setShowWhoCanMessageMe(false);
          setShowPrivacyCheckup(true);
        }}
      />
    );
  }

  if (showWhoCanMentionMe) {
    return (
      <WhoCanMentionMeScreen
        onBack={() => {
          setShowWhoCanMentionMe(false);
          setShowPrivacyCheckup(true);
        }}
      />
    );
  }

  if (showWhoCanTagMe) {
    return (
      <WhoCanTagMeScreen
        onBack={() => {
          setShowWhoCanTagMe(false);
          setShowPrivacyCheckup(true);
        }}
      />
    );
  }

  if (showPrivacyCheckup) {
    return (
      <PrivacyCheckupScreen
        onBack={() => setShowPrivacyCheckup(false)}
        onOpenSecurity={() => {
          setShowPrivacyCheckup(false);
          setShowLoginAlerts(true);
        }}
      />
    );
  }

  if (showLoginAlerts) {
    return (
      <LoginAlertsScreen
        onBack={() => {
          setShowLoginAlerts(false);
          setShowLoginActivity(true);
        }}
        onReviewAlert={() => {
          setShowLoginAlerts(false);
          setShowLoginActivity(true);
        }}
      />
    );
  }

  if (showDeviceManagement) {
    return (
      <DeviceManagementScreen
        onBack={() => {
          setShowDeviceManagement(false);
          setShowLoginActivity(true);
        }}
      />
    );
  }

  if (showLoginActivity) {
    return (
      <LoginActivityScreen
        onBack={() => {
          setShowLoginActivity(false);
          setShowSettingsHub(true);
        }}
      />
    );
  }

  if (showLiveModerationSettings) {
    return (
      <LiveModerationSettingsScreen
        onBack={() => {
          setShowLiveModerationSettings(false);
          setShowLiveModerators(true);
        }}
        onSave={() => {
          setShowLiveModerationSettings(false);
          setShowLiveModerators(true);
        }}
      />
    );
  }

  if (showLiveAnalytics) {
    return (
      <LiveAnalyticsScreen
        onBack={() => {
          setShowLiveAnalytics(false);
          setShowLiveReplay(true);
        }}
        onPublishReplay={() => {
          setShowLiveAnalytics(false);
          setShowLiveReplay(true);
        }}
      />
    );
  }

  if (showLiveReplay) {
    return (
      <LiveReplayScreen
        onBack={() => {
          setShowLiveReplay(false);
          setShowLivePreview(true);
        }}
      />
    );
  }

  if (showLiveReport) {
    return (
      <LiveReportScreen
        onBack={() => {
          setShowLiveReport(false);
          setShowLiveComments(true);
        }}
        onSubmit={() => {
          setShowLiveReport(false);
          setShowLiveComments(true);
        }}
      />
    );
  }

  if (showLiveGiftsHistory) {
    return (
      <LiveGiftsHistoryScreen
        onBack={() => {
          setShowLiveGiftsHistory(false);
          setShowLiveGifts(true);
        }}
      />
    );
  }

  if (showLiveGifts) {
    return (
      <LiveGiftsScreen
        onBack={() => {
          setShowLiveGifts(false);
          setShowLiveComments(true);
        }}
        onSendGift={() => {
          setShowLiveGifts(false);
          setShowLiveComments(true);
        }}
      />
    );
  }

  if (showAddGuest) {
    return (
      <AddGuestScreen
        onBack={() => {
          setShowAddGuest(false);
          setShowLivePreview(true);
        }}
      />
    );
  }

  if (showLiveModerators) {
    return (
      <LiveModeratorsScreen
        onBack={() => {
          setShowLiveModerators(false);
          setShowLiveComments(true);
        }}
      />
    );
  }

  if (showLiveComments) {
    return (
      <LiveCommentsScreen
        onClose={() => {
          setShowLiveComments(false);
          setShowLivePreview(true);
        }}
        onOpenAudience={() => {
          setShowLiveComments(false);
          setShowLiveAudience(true);
        }}
        onOpenModerators={() => {
          setShowLiveComments(false);
          setShowLiveModerators(true);
        }}
        onOpenGifts={() => {
          setShowLiveComments(false);
          setShowLiveGifts(true);
        }}
      />
    );
  }

  if (showLiveAudience) {
    return (
      <LiveAudienceScreen
        onBack={() => {
          setShowLiveAudience(false);
          setShowLivePreview(true);
        }}
      />
    );
  }

  if (showGoLiveSettings) {
    return (
      <GoLiveSettingsScreen
        onBack={() => {
          setShowGoLiveSettings(false);
          setShowLivePreview(true);
        }}
        onSave={() => {
          setShowGoLiveSettings(false);
          setShowLivePreview(true);
        }}
      />
    );
  }

  if (showLivePreview) {
    return (
      <LivePreviewScreen
        onClose={() => setShowLivePreview(false)}
        onGoLive={() => {
          setShowLivePreview(false);
          setShowLiveComments(true);
        }}
        onOpenSettings={() => {
          setShowLivePreview(false);
          setShowGoLiveSettings(true);
        }}
        onOpenAddGuest={() => {
          setShowLivePreview(false);
          setShowAddGuest(true);
        }}
      />
    );
  }

  if (showEligibilityStatus) {
    return (
      <EligibilityStatusScreen
        onBack={() => {
          setShowEligibilityStatus(false);
          setShowEarningsDashboard(true);
        }}
      />
    );
  }

  if (showCampaignResults) {
    return (
      <CampaignResultsScreen
        onBack={() => {
          setShowCampaignResults(false);
          setShowAdManager(true);
        }}
        onBoostAgain={() => {
          setShowCampaignResults(false);
          setShowBoostPost(true);
        }}
      />
    );
  }

  if (showBoostPost) {
    return (
      <BoostPostScreen
        onClose={() => {
          setShowBoostPost(false);
          setShowAdManager(true);
        }}
        onLaunch={() => {
          setShowBoostPost(false);
          setShowAdManager(true);
        }}
      />
    );
  }

  if (showAdManager) {
    return (
      <AdManagerScreen
        onBack={() => {
          setShowAdManager(false);
          setShowEarningsDashboard(true);
        }}
        onCreateAd={() => {
          setShowAdManager(false);
          setShowBoostPost(true);
        }}
        onSelectCampaign={() => {
          setShowAdManager(false);
          setShowCampaignResults(true);
        }}
      />
    );
  }

  if (showPartnershipRequests) {
    return (
      <PartnershipRequestsScreen
        onBack={() => {
          setShowPartnershipRequests(false);
          setShowBrandCollabs(true);
        }}
      />
    );
  }

  if (showBrandCollabs) {
    return (
      <BrandCollabsScreen
        onBack={() => {
          setShowBrandCollabs(false);
          setShowEarningsDashboard(true);
        }}
      />
    );
  }

  if (showExclusiveContent) {
    return (
      <ExclusiveContentScreen
        onBack={() => {
          setShowExclusiveContent(false);
          setShowSubscriptionPlans(true);
        }}
        onAddContent={() => {
          setShowExclusiveContent(false);
        }}
        onOpenPost={() => {
          setShowExclusiveContent(false);
          setShowPostDetail(true);
        }}
      />
    );
  }

  if (showSubscribers) {
    return (
      <SubscribersScreen
        onBack={() => {
          setShowSubscribers(false);
          setShowSubscriptionPlans(true);
        }}
        onSelectSubscriber={() => {
          setShowSubscribers(false);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showSubscriptionPlans) {
    return (
      <SubscriptionPlansScreen
        onBack={() => {
          setShowSubscriptionPlans(false);
          setShowEarningsDashboard(true);
        }}
        onAddTier={() => {
          setShowSubscriptionPlans(false);
          setShowExclusiveContent(true);
        }}
        onOpenSubscribers={() => {
          setShowSubscriptionPlans(false);
          setShowSubscribers(true);
        }}
      />
    );
  }

  if (showBankDetails) {
    return (
      <BankAccountDetailsScreen
        onBack={() => {
          setShowBankDetails(false);
          setShowPayoutSettings(true);
        }}
        onUpdate={() => {
          setShowBankDetails(false);
          setShowPayoutSettings(true);
        }}
      />
    );
  }

  if (showPayoutSettings) {
    return (
      <PayoutSettingsScreen
        onBack={() => {
          setShowPayoutSettings(false);
          setShowEarningsDashboard(true);
        }}
        onSave={() => {
          setShowPayoutSettings(false);
          setShowEarningsDashboard(true);
        }}
        onOpenBankDetails={() => {
          setShowPayoutSettings(false);
          setShowBankDetails(true);
        }}
      />
    );
  }

  if (showTransactions) {
    return (
      <TransactionHistoryScreen
        onBack={() => {
          setShowTransactions(false);
          setShowEarningsDashboard(true);
        }}
      />
    );
  }

  if (showCreatorWallet) {
    return (
      <CreatorWalletScreen
        onBack={() => {
          setShowCreatorWallet(false);
          setShowEarningsDashboard(true);
        }}
        onEditBank={() => {
          setShowCreatorWallet(false);
          setShowPayoutSettings(true);
        }}
        onSeeAllTransfers={() => {
          setShowCreatorWallet(false);
          setShowTransactions(true);
        }}
      />
    );
  }

  if (showEarningsDashboard) {
    return (
      <EarningsDashboardScreen
        onBack={() => {
          setShowEarningsDashboard(false);
          setShowCreatorDashboard(true);
        }}
        onOpenWallet={() => {
          setShowEarningsDashboard(false);
          setShowCreatorWallet(true);
        }}
        onOpenTransactions={() => {
          setShowEarningsDashboard(false);
          setShowTransactions(true);
        }}
        onOpenSubscriptions={() => {
          setShowEarningsDashboard(false);
          setShowSubscriptionPlans(true);
        }}
        onOpenBrandCollabs={() => {
          setShowEarningsDashboard(false);
          setShowBrandCollabs(true);
        }}
        onOpenPayoutSettings={() => {
          setShowEarningsDashboard(false);
          setShowPayoutSettings(true);
        }}
      />
    );
  }

  if (showContentPerformance) {
    return (
      <ContentPerformanceScreen
        onBack={() => {
          setShowContentPerformance(false);
          setShowCreatorAnalytics(true);
        }}
        onOpenItem={() => {
          setShowContentPerformance(false);
          setShowPostInsights(true);
        }}
      />
    );
  }

  if (showAudienceInsights) {
    return (
      <AudienceInsightsScreen
        onBack={() => {
          setShowAudienceInsights(false);
          setShowCreatorAnalytics(true);
        }}
      />
    );
  }

  if (showCreatorAnalytics) {
    return (
      <CreatorAnalyticsScreen
        onBack={() => {
          setShowCreatorAnalytics(false);
          setShowCreatorDashboard(true);
        }}
        onOpenAudience={() => {
          setShowCreatorAnalytics(false);
          setShowAudienceInsights(true);
        }}
        onOpenContent={() => {
          setShowCreatorAnalytics(false);
          setShowContentPerformance(true);
        }}
      />
    );
  }

  if (showCreatorDashboard) {
    return (
      <CreatorDashboardScreen
        onBack={() => setShowCreatorDashboard(false)}
      />
    );
  }

  if (showShareQr) {
    return <ShareQrProfileScreen onClose={() => setShowShareQr(false)} />;
  }

  if (followTab) {
    return (
      <FollowersFollowingScreen
        initialTab={followTab}
        onBack={() => setFollowTab(null)}
        onOpenProfile={() => {
          setFollowTab(null);
          setShowOtherProfile(true);
        }}
      />
    );
  }

  if (showEditProfile) {
    return (
      <EditProfileScreen
        onClose={() => {
          setInitialTab('Profile');
          setShowEditProfile(false);
        }}
        onSave={() => {
          setInitialTab('Profile');
          setShowEditProfile(false);
        }}
      />
    );
  }

  if (showOtherProfile) {
    return (
      <OtherUserProfileScreen
        userId={selectedUserId}
        onBack={() => {
          setShowOtherProfile(false);
          setSelectedUserId(undefined);
        }}
        onMessage={() => {
          setShowOtherProfile(false);
          setShowDirectChat(true);
        }}
        onOpenStory={() => setShowStoryViewer(true)}
        onOpenMutualFriends={() => {
          setShowOtherProfile(false);
          setShowMutualFriends(true);
        }}
      />
    );
  }

  if (showSuggestedCreators) {
    return (
      <SuggestedCreatorsScreen
        onBack={() => setShowSuggestedCreators(false)}
        onOpenProfile={() => setShowOtherProfile(true)}
      />
    );
  }

  return (
    <NavigationContainer>
      <MainTabs
        initialTab={initialTab}
        onSeeAllCreators={() => setShowSuggestedCreators(true)}
        onOpenProfile={(uid?: string) => {
          setSelectedUserId(uid);
          setShowOtherProfile(true);
        }}
        onOpenMessages={() => setShowChatInbox(true)}
        onOpenNotifications={() => setShowNotifications(true)}
        onOpenSearch={() => setShowActiveSearch(true)}
        onEditProfile={() => setShowEditProfile(true)}
        onShareProfile={() => setShowShareQr(true)}
        onOpenFollowers={() => setFollowTab('followers')}
        onOpenFollowing={() => setFollowTab('following')}
        onOpenStory={() => setShowStoryViewer(true)}
        onCreateStory={() => setShowCreateStory(true)}
        onOpenInsights={() => setShowCreatorDashboard(true)}
        onOpenMenu={() => setShowSettingsHub(true)}
        onOpenReelCamera={() => setShowRecordReel(true)}
        onOpenAudio={() => setShowAudio(true)}
        onOpenReelComments={() => setShowReelComments(true)}
        onOpenComments={() => setShowComments(true)}
        onOpenShare={() => setShowSharePost(true)}
        onEditMedia={() => setShowEditMedia(true)}
        onTagPeople={() => setShowTagPeople(true)}
        onSaveDraft={() => setShowDraftsQueue(true)}
        onViewPost={() => setShowPostDetail(true)}
        onOpenTrendingCurated={() => setShowTrendingCurated(true)}
      />
    </NavigationContainer>
  );
}
