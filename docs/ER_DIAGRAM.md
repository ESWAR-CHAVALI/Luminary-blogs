# Luminary Blogs — ER Diagram & Database Collection Schemas

## Entity Relationship Overview

```mermaid
erDiagram
    USERS ||--o{ BLOGS : authors
    USERS ||--o{ COMMENTS : posts
    USERS ||--o{ LIKES : gives
    USERS ||--o{ BOOKMARKS : saves
    BLOGS ||--o{ COMMENTS : contains
    BLOGS ||--o{ LIKES : receives
    BLOGS ||--o{ BOOKMARKS : receives
    CATEGORIES ||--o{ BLOGS : classifies

    USERS {
        string id PK
        string name
        string email UK
        string passwordHash
        string role "reader | author | admin"
        string avatar
        string bio
        string status "active | banned"
        timestamp createdAt
    }

    BLOGS {
        string id PK
        string title
        string subtitle
        string coverImage
        string content
        string authorId FK
        string authorName
        string category
        array tags
        string status "published | draft"
        boolean featured
        boolean trending
        int viewsCount
        int likesCount
        int bookmarksCount
        int commentsCount
        timestamp createdAt
        timestamp updatedAt
    }

    CATEGORIES {
        string id PK
        string name UK
        string slug
        string description
        string icon
        int count
    }

    COMMENTS {
        string id PK
        string blogId FK
        string userId FK
        string userName
        string userAvatar
        string content
        timestamp createdAt
    }

    LIKES {
        string id PK
        string blogId FK
        string userId FK
    }

    BOOKMARKS {
        string id PK
        string blogId FK
        string userId FK
        timestamp createdAt
    }
```
