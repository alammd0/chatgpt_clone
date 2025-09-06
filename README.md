## To-Do List

### High Priority
- **Build the UI:**
  - Create a `app/chat/page.tsx` to serve as the main chat interface.
  - Create `app/login/page.tsx` and `app/signup/page.tsx` for user authentication.
  - Design and build React components for the chat window, message display, and input form. Move them to the `components` directory.
- **Fix the `getAnswer` function in `lib/llma.ts`:**
  - After the tool call loop, the function should call the LLM again with the tool's output to get the final answer. Currently, it returns `undefined` if a tool is used.
- **Implement the `all-chatting` API route:**
  - Create `app/api/chat/all-chatting/route.ts` to fetch all conversations for the logged-in user.
- **Fix the database schema:**
  - Add a relation between `User` and `Conversation` in `prisma/schema.prisma` to easily retrieve all conversations for a user. A `userId` should be added to the `Conversation` model.

### Medium Priority
- **Connect UI to Backend:**
  - Implement the logic in the frontend to call the `login`, `signup`, `chatting`, and `all-chatting` API endpoints.
- **State Management:**
  - Implement state management on the frontend to handle chat history, user authentication, and conversation lists.
- **Error Handling:**
  - Improve error handling on both the frontend and backend. Display user-friendly error messages.

### Low Priority / Future Features
- **Implement RAG:**
  - Build the functionality to use the `DocumentChunk` model. This would involve creating an interface for users to upload documents, processing and chunking them, generating embeddings, and storing them in a vector database.
- **Refine the UI:**
  - Improve the styling and user experience of the chat application.
- **Add a title to conversations:**
  - The `chatting` route creates conversations with the title "New Chat". Implement a mechanism to generate a more descriptive title for each conversation, perhaps from the first few messages.