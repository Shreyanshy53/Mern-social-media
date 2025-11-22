# Design Guidelines: MERN Stack Social Media Platform

## Design Approach: Reference-Based (Instagram/Twitter)

**Primary References**: Instagram (primary), Twitter/X (secondary), LinkedIn (tertiary)
**Rationale**: Social media platforms require familiar interaction patterns, content-first layouts, and efficient navigation. Users expect Instagram-like visual hierarchy and interaction models.

**Key Design Principles**:
- Content supremacy: Posts, stories, and media are primary focus
- Familiar patterns: Leverage established social media conventions
- Efficient navigation: Quick access to feed, profile, chat, notifications
- Real-time clarity: Visual indicators for online status, typing, notifications
- Minimal friction: Streamlined posting, messaging, and interaction flows

---

## Typography

**Font Families**:
- Primary: `Inter` (Google Fonts) - all UI text, captions, comments
- Secondary: `Poppins` (Google Fonts) - headings, usernames, bold statements

**Hierarchy**:
- Display (username in profile): Poppins, 24px, 600 weight
- H1 (section headers): Poppins, 20px, 600 weight
- H2 (card titles): Poppins, 16px, 500 weight
- Body (posts, comments): Inter, 14px, 400 weight
- Caption (timestamps, meta): Inter, 12px, 400 weight
- Small (badges): Inter, 11px, 500 weight

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 3, 4, 6, 8, 12, 16**
- Component padding: `p-4`
- Section gaps: `gap-6` or `gap-8`
- Card spacing: `space-y-4`
- Icon margins: `m-2` or `m-3`
- Large containers: `p-12` or `p-16`

**Grid Structure**:
- Mobile: Single column, full width
- Tablet (md): 2-column where appropriate (chat list + chat window)
- Desktop (lg): 3-column layout (sidebar + feed + suggestions)

**Max Widths**:
- Feed/Posts: `max-w-2xl` (centered)
- Modals: `max-w-lg`
- Chat window: `max-w-4xl`
- Profile sections: `max-w-5xl`

---

## Component Library

### Navigation
**Top App Bar** (fixed, sticky):
- Platform logo/name (left)
- Search bar (center, expandable on mobile)
- Icons: Home, Messages, Notifications, Profile (right)
- Notification badge with unread count

**Side Navigation** (desktop only):
- Home, Explore, Messages, Notifications, Profile, Create Post
- Icon + label format
- Active state: bold with accent underline

**Bottom Tab Bar** (mobile only):
- Same icons as side nav
- Fixed bottom position
- Active state highlighting

### Feed Components
**Post Card**:
- User avatar + username + timestamp (header)
- Post image/video (full width, aspect ratio preserved)
- Action bar: Like, Comment, Share, Save icons
- Like count + first 2-3 comments preview
- "View all X comments" link
- Add comment input (inline)

**Story Circle**:
- Circular avatar with gradient ring (if unseen)
- Username below
- Horizontal scroll container at top of feed

### Chat/Messaging
**Chat List Item**:
- Avatar (left)
- Name + last message preview
- Timestamp (right)
- Online indicator (green dot on avatar)
- Unread badge

**Message Bubble**:
- Sent messages: Aligned right, accent background
- Received: Aligned left, neutral background
- Rounded corners (more rounded than standard buttons)
- Timestamp below
- Seen checkmarks (double check icons)

**Typing Indicator**:
- Three animated dots in message bubble style
- Appears below last message

### Profile
**Profile Header**:
- Cover area (optional background)
- Avatar (large, centered or left)
- Username (bold, large)
- Bio (normal weight)
- Stats row: Posts, Followers, Following (clickable)
- Follow/Unfollow button (prominent)
- Edit Profile button (for own profile)

**Profile Grid**:
- 3-column grid of posts (square thumbnails)
- Hover state shows like/comment counts

### Modals & Overlays
**Create Post Modal**:
- Image/video upload area (drag-drop or click)
- Caption textarea
- Location tag, mention options
- Post button (top right)

**Story Viewer**:
- Full-screen overlay
- Story content (centered)
- Progress bar segments (top)
- Previous/Next navigation (tap left/right)
- Close button (top right)

**Video Call Interface**:
- Full-screen video feeds
- Small self-preview (bottom right corner)
- Controls bar (bottom): Mute, Camera toggle, End call, Screen share
- Incoming call popup: Caller info, Accept/Reject buttons with blurred background

### Notifications
**Notification Item**:
- Avatar + action text + timestamp
- Different icons for: Follow, Like, Comment, Message
- Unread indicator (dot or bold text)
- Tap to navigate to relevant content

**Toast Notification**:
- Slide from top
- Brief message with icon
- Auto-dismiss after 3-4 seconds

### Forms & Inputs
**Input Fields**:
- Rounded corners (md)
- Border on default, accent on focus
- Consistent height (h-10 or h-12)
- Placeholder styling

**Buttons**:
- Primary: Filled with accent
- Secondary: Outline style
- Ghost: Text only for tertiary actions
- Rounded corners (md)
- When overlaying images: Semi-transparent background with backdrop blur

### Real-time Indicators
- **Online Status**: Small green dot on avatar
- **Typing Indicator**: Three animated dots
- **Seen Status**: Double checkmark icons
- **Notification Badge**: Red circle with count

---

## Animations

**Minimal Use**:
- Subtle fade-in for new messages/notifications
- Smooth page transitions (150-200ms)
- Like button pulse on tap
- Story progress bar animation
- Typing indicator dots animation

**Avoid**: Heavy scroll animations, parallax effects, complex transitions

---

## Images

**Profile/User Images**:
- Avatar: Circular, various sizes (32px, 48px, 64px, 128px)
- Cover image: 16:9 ratio, optional

**Content Images**:
- Post images: Original aspect ratio, max width of feed container
- Story images: 9:16 vertical format, full screen
- Chat images: Thumbnail in bubble, expandable on tap

**Placeholder Strategy**:
- Use skeleton loaders for loading states
- Default avatar: Initials or generic user icon
- Image upload areas: Dashed border with upload icon

**No Hero Image**: This is an application, not a marketing site. Launch directly into authenticated feed or login screen.

---

## Dark/Light Mode

Implement theme toggle (icon in profile or settings):
- System should support both themes from the start
- Smooth transition between modes (200ms)
- Persist user preference in localStorage
- High contrast text in both modes for accessibility

---

## Responsive Behavior

**Mobile** (< 768px):
- Bottom tab navigation
- Full-width feed
- Collapsible search
- Stories horizontal scroll

**Tablet** (768px - 1024px):
- Side navigation appears
- 2-column layouts where beneficial
- Chat: List + conversation side-by-side

**Desktop** (> 1024px):
- 3-column layout: Nav + Feed + Suggestions
- Larger modals
- Hover states active
- Story viewer with keyboard shortcuts