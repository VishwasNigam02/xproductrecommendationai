# Product Recommendation AI

A React chatbot that suggests products for your budget. Its replies are predefined in a JSON file, so it needs no server or AI service.

**Live demo:** https://xproductrecommendationai-five.vercel.app

## Features

- **Chat:** ask for jeans, a smartphone, a laptop or a T-shirt, or pick one from the cards. The bot asks for your budget, then suggests products.
- **Feedback on each response:** hover over a response to like or dislike it. A like asks for a rating out of 5, and a dislike asks for written feedback.
- **Feedback on the conversation:** after the suggestions, rate the whole chat out of 5 and add a comment.
- **Previous Suggestions:** saved chats, with their ratings and feedback, and a filter by rating.
- **Dark and light mode:** your choice is remembered.
- **Saved data:** the current chat and the saved chats stay after a page refresh.
- **Responsive layout:** on tablets and phones the sidebar becomes a menu.

## Built with

| Package | Used for |
| --- | --- |
| [React](https://react.dev) (Create React App) | User interface |
| [React Router](https://reactrouter.com) | Pages |
| [react-modal](https://reactcommunity.org/react-modal/) | Feedback window and mobile menu |
| [React Icons](https://react-icons.github.io/react-icons/) | Icons |

## Run it locally

You need [Node.js](https://nodejs.org) 20 or later.

```bash
git clone https://github.com/VishwasNigam02/xproductrecommendationai.git
cd xproductrecommendationai
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How a chat works

1. You name a product, such as "I want jeans".
2. The bot replies with that product's budget ranges.
3. You enter a range, such as "500 - 1000", or one amount, such as "800".
4. The bot lists the suggestions for that budget. You can then try another budget or product.

If the bot can't match your message, it replies "Sorry, I did not understand your query!".

To change the products, budgets or replies, edit `src/data.json`.

## Project structure

```
src/
├── index.js            Starts the app and sets up the modal
├── App.js              Holds the current chat, the saved chats and the theme
├── App.css             Styles, including dark mode and the mobile layout
├── data.json           Products, budgets and the bot's replies
├── getReply.js         Finds the reply to a message
├── useLocalStorage.js  useState that also saves to localStorage
├── assets/             Logo and avatars
├── components/         Header, sidebar, chat message, star rating and more
└── pages/              ChatPage (/) and HistoryPage (/history)
```

`vercel.json` sends every address to the app, so `/history` also opens directly on Vercel.

| `localStorage` key | Holds |
| --- | --- |
| `currentChat` | The chat you have open |
| `conversations` | The saved chats |
| `theme` | `light` or `dark` |
