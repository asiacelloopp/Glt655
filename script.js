body {
  font-family: Arial, sans-serif;
  margin:0; padding:0;
  background: #f5f5f5;
}

.login-container {
  display:flex;
  justify-content:center;
  align-items:center;
  height:100vh;
}

.login-box {
  background:#fff;
  padding:20px;
  border-radius:10px;
  box-shadow:0 0 10px rgba(0,0,0,0.2);
  width:90%;
  max-width:400px;
  text-align:center;
}

.login-box input, .login-box select, .login-box button {
  width:100%;
  margin:10px 0;
  padding:10px;
  border-radius:5px;
  border:1px solid #ccc;
}

.login-box button {
  background:#007BFF;
  color:#fff;
  border:none;
  cursor:pointer;
}

.dashboard {
  padding:10px;
  display:none;
}

.top-bar {
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.top-bar button {
  background:#FF4D4D;
  color:#fff;
  border:none;
  padding:5px 10px;
  border-radius:5px;
  cursor:pointer;
}

.employee-actions button {
  margin:5px;
  padding:10px;
  border:none;
  border-radius:5px;
  background:#007BFF;
  color:#fff;
  cursor:pointer;
}

table {
  width:100%;
  border-collapse:collapse;
  margin-top:10px;
}

table, th, td {
  border:1px solid #ccc;
}

th, td {
  padding:10px;
  text-align:center;
}

button.btn-primary {
  background:#007BFF;
  color:#fff;
  border:none;
  padding:5px 10px;
  border-radius:5px;
  cursor:pointer;
}

.toast {
  visibility:hidden;
  min-width:250px;
  margin-left:-125px;
  background-color:#333;
  color:#fff;
  text-align:center;
  border-radius:5px;
  padding:10px;
  position:fixed;
  z-index:1;
  left:50%;
  bottom:30px;
  font-size:17px;
}

.toast.show {
  visibility:visible;
  animation: fadein 0.5s, fadeout 0.5s 2.5s;
}

.toast.success { background:green; }
.toast.error { background:red; }

@keyframes fadein { from{bottom:0; opacity:0;} to{bottom:30px; opacity:1;} }
@keyframes fadeout { from{bottom:30px; opacity:1;} to{bottom:0; opacity:0;} }

video { width:100%; max-width:400px; margin-top:10px; border-radius:10px; }