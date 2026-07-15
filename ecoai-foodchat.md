# EchoAI Food Chatbot - Project Documentation

## Project Overview
AI-powered food ordering chatbot using **React + Node.js + LLM**.  
Users chat naturally, the bot extracts order details (item, quantity, flavour), asks for missing info, and creates an order when ready.

---

## Entity Relationship Diagram (ERD)

### Entities & Relationships

```mermaid
erDiagram
    USER {
        string id PK
        string name
        string email
        string phone
        datetime createdAt
    }

    CHAT_SESSION {
        string id PK
        string userId FK
        string title
        datetime createdAt
        datetime updatedAt
    }

    MESSAGE {
        string id PK
        string chatId FK
        string role "user | assistant"
        string content
        json extractedData "null or {itemName, quantity, flavour, etc}"
        datetime createdAt
    }

    ORDER {
        string id PK
        string userId FK
        string chatId FK
        string itemName
        int quantity
        string flavour
        string size
        string status "pending | confirmed | cancelled"
        json customizations
        decimal totalAmount
        datetime createdAt
    }

    MENU_ITEM {
        string id PK
        string name
        decimal price
        string category
        json availableFlavours
    }

    USER ||--o{ CHAT_SESSION : "has"
    CHAT_SESSION ||--o{ MESSAGE : "contains"
    USER ||--o{ ORDER : "places"
    CHAT_SESSION ||--o{ ORDER : "generates"
```

### Explanation
- **User** → Can have multiple chat sessions and orders.
- **Chat Session** → Groups messages for one conversation.
- **Message** → Stores user & assistant messages + extracted structured data.
- **Order** → Final confirmed orders linked to user and chat.
- **Menu Item** (Optional) → For future menu database.

---

## Folder Structure

### Root
```
echoai-food-chatbot/
├── client/                  # React Frontend
├── server/                  # Node.js Backend
├── ECHOAI_FOOD_CHATBOT_PROJECT.md
├── .gitignore
└── README.md
```

### Client (React)
```
client/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   ├── chat/
│   │   │   ├── ChatWindow.tsx
│   │   │   ├── MessageBubble.tsx
│   │   │   ├── InputBar.tsx
│   │   │   └── OrderSummary.tsx
│   │   ├── ui/                  # Button, Card, etc.
│   │   └── common/
│   ├── pages/
│   ├── store/                   # Zustand stores
│   ├── hooks/
│   ├── lib/
│   │   └── api.ts
│   ├── types/
│   └── App.tsx
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

### Server (Node.js + Express)
```
server/
├── src/
│   ├── config/
│   ├── controllers/
│   │   ├── chat.controller.ts
│   │   └── order.controller.ts
│   ├── routes/
│   │   ├── chat.routes.ts
│   │   └── order.routes.ts
│   ├── services/
│   │   ├── llm.service.ts       # Main LLM logic + order extraction
│   │   ├── order.service.ts
│   │   └── menu.service.ts
│   ├── models/
│   │   ├── User.ts
│   │   ├── ChatSession.ts
│   │   ├── Message.ts
│   │   └── Order.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── error.middleware.ts
│   ├── utils/
│   ├── server.ts
│   └── types/
├── .env
├── tsconfig.json
└── package.json
```

---

## Key API Endpoints (Planned)

**Chat:**
- `POST /api/chat` → Send message → Get streaming response + extracted data

**Orders:**
- `POST /api/orders` → Create order
- `GET /api/orders` → Get user orders

---

## Next Steps
1. Setup backend (Express + MongoDB)
2. Implement LLM service with structured output for orders
3. Build React chat UI
4. Connect streaming responses

You can refer to this file anytime.
```

**File created successfully.** You can now view it in your project. Let me know if you want any changes to the ERD or folder structure. 

Ready for the next part? (e.g. "setup backend", "llm service code", etc.)