import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import axios from "axios";
import type { Book } from "./types";

interface BookState {
  status: "idle" | "pending" | "fulfilled" | "rejected";
  books: Book[];
  error: string | null;
}

const initialState: BookState = {
  status: "idle",
  books: [],
  error: null,
};

const API_URL = "http://localhost:8080/books";

// 🔹 Lấy danh sách
export const fetchData = createAsyncThunk("books/fetch", async () => {
  const res = await axios.get<Book[]>(API_URL);
  return res.data;
});

// 🔹 Thêm sách
export const addBook = createAsyncThunk(
  "books/add",
  async (book: Omit<Book, "id">) => {
    const res = await axios.post<Book>(API_URL, book);
    return res.data;
  }
);

// 🔹 Sửa sách
export const updateBook = createAsyncThunk(
  "books/update",
  async (book: Book) => {
    const res = await axios.put<Book>(`${API_URL}/${book.id}`, book);
    return res.data;
  }
);

// 🔹 Xóa sách
export const deleteBook = createAsyncThunk(
  "books/delete",
  async (id: string) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
);

export const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchData.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchData.fulfilled, (state, action: PayloadAction<Book[]>) => {
        state.status = "fulfilled";
        state.books = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.error.message || "Fetch failed";
      })

      // Add
      .addCase(addBook.fulfilled, (state, action: PayloadAction<Book>) => {
        state.books.unshift(action.payload);
      })

      // Update
      .addCase(updateBook.fulfilled, (state, action: PayloadAction<Book>) => {
        state.books = state.books.map((b) =>
          b.id === action.payload.id ? action.payload : b
        );
      })

      // Delete
      .addCase(deleteBook.fulfilled, (state, action: PayloadAction<string>) => {
        state.books = state.books.filter((b) => b.id !== action.payload);
      });
  },
});

export default bookSlice.reducer;
