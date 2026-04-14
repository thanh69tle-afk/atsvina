import React from "react";
import * as XLSX from "xlsx";

export default function App() {
  const [rows, setRows] = React.useState([]);
  const [keyword, setKeyword] = React.useState("");

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target.result;
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);

      const mapped = json.map((item) => ({
        ten: item["Tên"] || "",
        ma: item["Mã"] || "",
        giasan: item["Giá sàn"] || "",
        tonkho: item["Tồn kho"] || "",
        hang: item["Hãng"] || "",
        ncc: item["NCC"] || "",
        hinhanh: item["Hình ảnh"] || "",
        ghichu: item["Ghi chú"] || "",
      }));

      setRows(mapped);
    };

    reader.readAsArrayBuffer(file);
  };

  const filtered = rows.filter(
    (r) =>
      r.ten.toLowerCase().includes(keyword.toLowerCase()) ||
      r.ma.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>atsvina</h2>

      <input type="file" onChange={handleFileUpload} />
      <br /><br />

      <input
        placeholder="Tìm theo tên hoặc mã..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <br /><br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Tên</th>
            <th>Mã</th>
            <th>Giá sàn</th>
            <th>Tồn kho</th>
            <th>Hãng</th>
            <th>NCC</th>
            <th>Hình ảnh</th>
            <th>Ghi chú</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((r, i) => (
            <tr key={i}>
              <td>{r.ten}</td>
              <td>{r.ma}</td>
              <td>{r.giasan}</td>
              <td>{r.tonkho}</td>
              <td>{r.hang}</td>
              <td>{r.ncc}</td>
              <td>{r.hinhanh}</td>
              <td>{r.ghichu}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}