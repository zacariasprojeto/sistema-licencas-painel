import React, { useState, useEffect } from "react";
import {
  Home, Users, FileText, Trash2, LogOut, Edit, Save, X, PlusCircle
} from "lucide-react";

// Firestore
import { collection, query, where, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "./firebase";

const LicenseManagementSystem = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [session, setSession] = useState(null);
  const [clientes, setClientes] = useState([]);
  const [licencas, setLicencas] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  // -------------------------------
  // 🔹 TOAST
  // -------------------------------
  const showToast = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toISOString().slice(0, 16).replace("T", " ");
  };

  // -------------------------------
  // 🔹 LOGIN
  // -------------------------------
  const LoginScreen = () => {
    const [form, setForm] = useState({ nome: "", senha: "" });
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
      e.preventDefault();
      setError("");

      try {
        const q = query(
          collection(db, "usuarios"),
          where("nome", "==", form.nome),
          where("senha", "==", form.senha)
        );
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          const userData = snapshot.docs[0].data();
          setSession(userData);
          showToast("Login realizado com sucesso!");
        } else {
          setError("Usuário ou senha inválidos!");
        }
      } catch (err) {
        console.error(err);
        setError("Erro ao conectar ao servidor.");
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-xl w-96">
          <h1 className="text-2xl font-bold text-center mb-6">Sistema de Licenças</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Usuário"
              className="w-full border rounded px-3 py-2"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              required
            />
            <div className="flex border rounded px-2">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Senha"
                className="flex-1 py-2 outline-none"
                value={form.senha}
                onChange={(e) => setForm({ ...form, senha: e.target.value })}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-sm text-blue-600 px-2"
              >
                {showPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  };

  // -------------------------------
  // 🔹 CRUD CLIENTES
  // -------------------------------
  const fetchClientes = async () => {
    const snapshot = await getDocs(collection(db, "clientes"));
    setClientes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const addCliente = async (cliente) => {
    await addDoc(collection(db, "clientes"), cliente);
    fetchClientes();
  };

  const updateCliente = async (id, cliente) => {
    await updateDoc(doc(db, "clientes", id), cliente);
    fetchClientes();
  };

  const deleteCliente = async (id) => {
    await deleteDoc(doc(db, "clientes", id));
    fetchClientes();
  };

  // -------------------------------
  // 🔹 CRUD LICENÇAS
  // -------------------------------
  const fetchLicencas = async () => {
    const snapshot = await getDocs(collection(db, "licencas"));
    setLicencas(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const addLicenca = async (licenca) => {
    await addDoc(collection(db, "licencas"), licenca);
    fetchLicencas();
  };

  const updateLicenca = async (id, licenca) => {
    await updateDoc(doc(db, "licencas", id), licenca);
    fetchLicencas();
  };

  const deleteLicenca = async (id) => {
    await deleteDoc(doc(db, "licencas", id));
    fetchLicencas();
  };

  // -------------------------------
  // 🔹 CARREGAR DADOS
  // -------------------------------
  useEffect(() => {
    if (session) {
      fetchClientes();
      fetchLicencas();
    }
  }, [session]);

  // -------------------------------
  // 🔹 PÁGINAS
  // -------------------------------
  const Dashboard = () => (
    <div>
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p>Bem-vindo, {session?.nome}!</p>
      <p>Total de Clientes: {clientes.length}</p>
      <p>Total de Licenças: {licencas.length}</p>
    </div>
  );

  const ClientManagement = () => {
    const [form, setForm] = useState({ nome: "", area: "", telefone: "" });
    const [editingId, setEditingId] = useState(null);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (editingId) {
        updateCliente(editingId, form);
        setEditingId(null);
      } else {
        addCliente(form);
      }
      setForm({ nome: "", area: "", telefone: "" });
    };

    return (
      <div>
        <h2 className="text-xl font-bold mb-2">Gerenciamento de Clientes</h2>
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input placeholder="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
          <input placeholder="Área" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
          <input placeholder="Telefone" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
          <button className="bg-green-600 text-white px-4">{editingId ? "Atualizar" : "Adicionar"}</button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm({ nome: "", area: "", telefone: "" }); }}>
              <X className="inline w-4 h-4" /> Cancelar
            </button>
          )}
        </form>
        <ul>
          {clientes.map(c => (
            <li key={c.id} className="flex justify-between border-b py-1">
              {c.nome} - {c.area} ha - {c.telefone}
              <span>
                <button onClick={() => { setForm(c); setEditingId(c.id); }} className="text-blue-600 mx-2"><Edit className="inline w-4 h-4" /></button>
                <button onClick={() => deleteCliente(c.id)} className="text-red-600"><Trash2 className="inline w-4 h-4" /></button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const LicenseManagement = () => {
    const [form, setForm] = useState({ cliente: "", semente: "", licenca: "" });
    const [editingId, setEditingId] = useState(null);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (editingId) {
        updateLicenca(editingId, form);
        setEditingId(null);
      } else {
        addLicenca({ ...form, dataHora: getCurrentDateTime(), pago: false });
      }
      setForm({ cliente: "", semente: "", licenca: "" });
    };

    return (
      <div>
        <h2 className="text-xl font-bold mb-2">Gerenciamento de Licenças</h2>
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input placeholder="Cliente" value={form.cliente} onChange={(e) => setForm({ ...form, cliente: e.target.value })} />
          <input placeholder="Semente" value={form.semente} onChange={(e) => setForm({ ...form, semente: e.target.value })} />
          <input placeholder="Licença" value={form.licenca} onChange={(e) => setForm({ ...form, licenca: e.target.value })} />
          <button className="bg-purple-600 text-white px-4">{editingId ? "Atualizar" : "Criar"}</button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm({ cliente: "", semente: "", licenca: "" }); }}>
              <X className="inline w-4 h-4" /> Cancelar
            </button>
          )}
        </form>
        <ul>
          {licencas.map(l => (
            <li key={l.id} className="flex justify-between border-b py-1">
              {l.cliente} - {l.semente} - {l.licenca} - {l.pago ? "PAGO" : "PENDENTE"}
              <span>
                <button onClick={() => { setForm(l); setEditingId(l.id); }} className="text-blue-600 mx-2"><Edit className="inline w-4 h-4" /></button>
                <button onClick={() => deleteLicenca(l.id)} className="text-red-600"><Trash2 className="inline w-4 h-4" /></button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const pages = {
    dashboard: <Dashboard />,
    clientes: <ClientManagement />,
    licencas: <LicenseManagement />,
  };

  if (!session) return <LoginScreen />;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-4">
        <h2 className="font-bold mb-4">Sistema</h2>
        <nav className="space-y-2">
          <button onClick={() => setCurrentPage("dashboard")}>Dashboard</button>
          <button onClick={() => setCurrentPage("clientes")}>Clientes</button>
          <button onClick={() => setCurrentPage("licencas")}>Licenças</button>
          <button onClick={() => setSession(null)} className="text-red-500">
            <LogOut className="inline w-4 h-4" /> Sair
          </button>
        </nav>
      </aside>

      {/* Conteúdo */}
      <main className="flex-1 p-6">{pages[currentPage]}</main>

      {/* Toast */}
      {showNotification && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded">
          {notificationMessage}
        </div>
      )}
    </div>
  );
};

export default LicenseManagementSystem;
