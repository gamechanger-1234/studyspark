const id = "cfc50dc5-875a-4a07-bbab-72e9b1533d4f";
fetch("http://localhost:3001/api/admin?id=" + id, {
  method: "DELETE", 
  headers: {"Authorization": "Bearer admin-secret-token"}
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
