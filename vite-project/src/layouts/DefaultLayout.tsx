import { BookOutlined } from "@ant-design/icons";
import BookManager from "../components/BookManager";

export default function DefaultLayout() {
  return (
    <div style={{ padding: "10px", backgroundColor: "#EDEDED", fontFamily: "calibri" }}>
      <div
        style={{
          backgroundColor: "black",
          display: "flex",
          flexDirection: "column",
          color: "white",
          textAlign: "center",
          gap: "10px",
          borderRadius: "10px",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <BookOutlined style={{ fontSize: "xxx-large" }} />
          <h1 style={{ fontSize: "xxx-large" }}>Quản lý sách</h1>
        </div>
        <p style={{ marginBottom: "20px" }}>
          Quản lý, chỉnh sửa và cập nhật sách trong hệ thống
        </p>
      </div>
      <BookManager />
    </div>
  );
}
