import React, { useReducer, useState } from "react";
import {
  EditOutlined,
  DeleteOutlined,
  SortAscendingOutlined,
} from "@ant-design/icons";
import { Modal, Input, Button } from "antd";

interface Book {
  id: number;
  title: string;
}

type Action =
  | { type: "ADD"; payload: string }
  | { type: "DELETE"; payload: number }
  | { type: "EDIT"; payload: { id: number; title: string } };

function bookReducer(state: Book[], action: Action): Book[] {
  switch (action.type) {
    case "ADD": {
      if (!action.payload.trim()) return state;
      const nextId =
        state.length > 0 ? Math.max(...state.map((b) => b.id)) + 1 : 1;
      return [...state, { id: nextId, title: action.payload }];
    }
    case "DELETE":
      return state.filter((book) => book.id !== action.payload);
    case "EDIT":
      return state.map((book) =>
        book.id === action.payload.id
          ? { ...book, title: action.payload.title }
          : book
      );
    default:
      return state;
  }
}

export default function BookManager() {
  const [books, dispatch] = useReducer(bookReducer, [
    { id: 1, title: "Clean Code" },
    { id: 2, title: "Design Patterns" },
    { id: 3, title: "Refactoring" },
    { id: 4, title: "Domain-Driven Design" },
    { id: 5, title: "The Pragmatic Programmer" },
  ]);

  const [newBook, setNewBook] = useState("");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentBook, setCurrentBook] = useState<Book | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const handleAdd = () => {
    if (newBook.trim() === "") return;
    dispatch({ type: "ADD", payload: newBook });
    setNewBook("");
  };
  const handleEdit = (book: Book) => {
    setCurrentBook(book);
    setEditTitle(book.title);
    setIsEditOpen(true);
  };

  const confirmEdit = () => {
    if (currentBook) {
      dispatch({
        type: "EDIT",
        payload: { id: currentBook.id, title: editTitle },
      });
    }
    setIsEditOpen(false);
  };
  const handleDelete = (book: Book) => {
    setCurrentBook(book);
    setIsDeleteOpen(true);
  };

  const confirmDelete = () => {
    if (currentBook) {
      dispatch({ type: "DELETE", payload: currentBook.id });
    }
    setIsDeleteOpen(false);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <Input
            placeholder="Nhập tiêu đề sách"
            value={newBook}
            onChange={(e) => setNewBook(e.target.value)}
            style={{ width: "500px" }}
          />
          <Button type="primary" onClick={handleAdd}>
            + Thêm sách
          </Button>
        </div>
        <div
          style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}
        >
          <table
            style={{
              border: "1px solid black",
              width: "100%",
              minHeight: "283px",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th style={{ border: "1px solid black", padding: "10px" }}>ID</th>
                <th style={{ border: "1px solid black", padding: "10px" }}>
                  Tiêu đề <SortAscendingOutlined />
                </th>
                <th style={{ border: "1px solid black", padding: "10px" }}>
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td style={{ border: "1px solid black", padding: "8px" }}>
                    {book.id}
                  </td>
                  <td style={{ border: "1px solid black", padding: "8px" }}>
                    {book.title}
                  </td>
                  <td style={{ border: "1px solid black", padding: "8px" }}>
                    <Button
                      onClick={() => handleEdit(book)}
                      shape="circle"
                      icon={<EditOutlined />}
                      style={{ marginRight: "10px" }}
                    />
                    <Button
                      onClick={() => handleDelete(book)}
                      shape="circle"
                      danger
                      icon={<DeleteOutlined />}
                    />
                  </td>
                </tr>
              ))}
              {books.length === 0 && (
                <tr>
                  <td colSpan={3} style={{ textAlign: "center", padding: "10px" }}>
                    Không có sách nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        title="Chỉnh sửa sách"
        open={isEditOpen}
        onCancel={() => setIsEditOpen(false)}
        onOk={confirmEdit}
      >
        <Input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="Nhập tiêu đề mới"
        />
      </Modal>

      <Modal
        title="Xác nhận xóa"
        open={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        onOk={confirmDelete}
      >
        <p>Bạn có chắc muốn xóa sách "{currentBook?.title}" không?</p>
      </Modal>
    </div>
  );
}
