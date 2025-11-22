# Design Guidelines: ShreyVerse - Cosmic Social Media Platform

## Brand Identity: ShreyVerse

**Application Name**: ShreyVerse - Connect with the cosmos of friends

**Design Philosophy**: A cosmic-themed social media platform with galaxy blue as the primary color and stardust white as the secondary palette. The design evokes a sense of exploration, connection, and digital universe.

**Key Design Principles**:
- Cosmic elegance: Galaxy blue (#1a255a) paired with stardust white (#f5f5f7)
- Content supremacy: Posts, stories, and media are primary focus
- Familiar patterns: Leverage established social media conventions
- Efficient navigation: Quick access to feed, profile, chat, notifications
- Real-time clarity: Visual indicators for online status, typing, notifications
- Minimal friction: Streamlined posting, messaging, and interaction flows

---

## Color Palette: Galaxy Blue & Stardust White

### Light Mode
- **Background**: Stardust White (#f5f5f7) - clean, spacious feel
- **Foreground/Text**: Galaxy Blue (#1a255a) - deep, rich blue text
- **Primary Accent**: Galaxy Blue (#4d6fcf) - interactive elements and CTAs
- **Cards**: Pure White (#ffffff) - elevated content containers
- **Borders**: Light Galaxy Blue (#d4e0f0) - subtle structure
- **Sidebar**: Off-white (#fafafa) - secondary navigation space

### Dark Mode
- **Background**: Deep Galaxy Blue (#1a2456) - cosmic night sky
- **Foreground/Text**: Stardust White (#f5f5f7) - bright, readable text
- **Primary Accent**: Bright Galaxy Blue (#6b8cff) - glowing interactive elements
- **Cards**: Dark Galaxy Blue (#2d3a6b) - elevated content on cosmic background
- **Borders**: Medium Galaxy Blue (#425589) - structure on dark background
- **Sidebar**: Very Dark Galaxy Blue (#162347) - deepest blue for navigation

### Semantic Colors
- **Success**: #22c55e (green - unchanged, works with scheme)
- **Warning**: #f59e0b (amber - unchanged, works with scheme)
- **Destructive**: #ef4444 (red - unchanged, works with scheme)
- **Online Status**: #22c55e (green dot on avatars)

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
- ShreyVerse logo/name (left) - in Galaxy Blue
- Search bar (center, expandable on mobile)
- Icons: Home, Messages, Notifications, Profile (right)
- Notification badge with unread count

**Side Navigation** (desktop only):
- Home, Explore, Messages, Notifications, Profile, Create Post
- Icon + label format
- Active state: bold with Galaxy Blue accent underline

**Bottom Tab Bar** (mobile only):
- Same icons as side nav
- Fixed bottom position
- Active state highlighting in Galaxy Blue

### Feed Components
**Post Card**:
- User avatar + username + timestamp (header)
- Post image/video (full width, aspect ratio preserved)
- Action bar: Like, Comment, Share, Save icons
- Like count + first 2-3 comments preview
- "View all X comments" link
- Add comment input (inline)

**Story Circle**:
- Circular avatar with Galaxy Blue gradient ring (if unseen)
- Username below
- Horizontal scroll container at top of feed

### Chat/Messaging
**Chat List Item**:
- Avatar (left)
- Name + last message preview
- Timestamp (right)
- Online indicator (green dot on avatar)
- Unread badge in Galaxy Blue

**Message Bubble**:
- Sent messages: Aligned right, Galaxy Blue background
- Received: Aligned left, neutral/card background
- Rounded corners (more rounded than standard buttons)
- Timestamp below
- Seen checkmarks (double check icons)

**Typing Indicator**:
- Three animated dots in Galaxy Blue message bubble style
- Appears below last message

### Profile
**Profile Header**:
- Cover area (optional background)
- Avatar (large, centered or left)
- Username (bold, large, Galaxy Blue)
- Bio (normal weight)
- Stats row: Posts, Followers, Following (clickable)
- Follow/Unfollow button (prominent, Galaxy Blue)
- Edit Profile button (for own profile)

**Profile Grid**:
- 3-column grid of posts (square thumbnails)
- Hover state shows like/comment counts in Galaxy Blue

### Modals & Overlays
**Create Post Modal**:
- Image/video upload area (drag-drop or click)
- Caption textarea
- Location tag, mention options
- Post button (top right) - Galaxy Blue

**Story Viewer**:
- Full-screen overlay
- Story content (centered)
- Progress bar segments (top) - Galaxy Blue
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
- Galaxy Blue border on default, accent on focus
- Consistent height (h-10 or h-12)
- Placeholder styling

**Buttons**:
- Primary: Filled with Galaxy Blue
- Secondary: Outline style with Galaxy Blue border
- Ghost: Text only for tertiary actions
- Rounded corners (md)
- When overlaying images: Semi-transparent Galaxy Blue background with backdrop blur

### Real-time Indicators
- **Online Status**: Small green dot on avatar
- **Typing Indicator**: Three animated dots in Galaxy Blue
- **Seen Status**: Double checkmark icons
- **Notification Badge**: Galaxy Blue circle with count

---

## Animations

**Minimal Use**:
- Subtle fade-in for new messages/notifications
- Smooth page transitions (150-200ms)
- Like button pulse on tap
- Story progress bar animation in Galaxy Blue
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
- Default avatar: Initials in Galaxy Blue circle or generic user icon
- Image upload areas: Dashed Galaxy Blue border with upload icon

**No Hero Image**: This is an application, not a marketing site. Launch directly into authenticated feed or login screen.

---

## Dark/Light Mode

Implement theme toggle (icon in profile or settings):
- System should support both themes from the start
- Smooth transition between modes (200ms)
- Persist user preference in localStorage
- High contrast text in both modes for accessibility
- Galaxy blue adapts luminosity: lighter in dark mode, deeper in light mode

---

## Responsive Behavior

**Mobile** (< 768px):
- Bottom tab navigation in Galaxy Blue theme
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
