// src/Login.jsx
import React, { useState } from "react";
import { FileText, AlertCircle, Eye, EyeOff } from "lucide-react";
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";
import { initializeApp } from "firebase/app";

// Configuração do Firebase (copie a sua do Firebase Console)
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "sistema-licencas.firebaseapp.com",
  projectId: "sistema-licencas",
  storageBucket: "sistema-licencas.appspot.com",
  messagingSenderId: "956589931849",
  appId: "1:956589931849:web:127bf4b47633a8195ae98",
  measurementId: "G-C3LWKRE8FK"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ nome: "", senha: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Busca no Firestore na coleção "usuarios"
      const q = query(
        collection(db, "usuarios"),
        where("nome", "==", form.nome),
        where("senha", "==", form.senha)
      );

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const user = querySnapshot.docs[0].data();
        onLogin(user); // passa o usuário para o App
      } else {
        setError("Usuário ou senha inválidos!");
      }
    } catch (err) {
      console.error(err);
      setError("Erro ao conectar no servidor!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="p-8 rounded-2xl shadow-2xl w-96 bg-white">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-4">
            <FileText className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Sistema de Licenças</h1>
          <p className="mt-2 text-gray-600">Faça login para continuar</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Usuário</label>
            <input
              type="text"
              placeholder="Digite seu usuário"
              className="w-full px-4 py-3 rounded-lg border bg-gray-50 border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Senha</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                className="w-full px-4 py-3 rounded-lg border bg-gray-50 border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.senha}
                onChange={(e) => setForm({ ...form, senha: e.target.value })}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-100 text-red-700 rounded-lg">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg"
          >
            Entrar no Sistema
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
