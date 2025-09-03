import React, { useState, useEffect, useRef } from "react";
import {
  Home,
  Users,
  FileText,
  CheckCircle,
  Sun,
  Moon,
  Printer,
  Trash2,
  Search,
  LogOut,
  DollarSign,
  Calendar,
  Phone,
  Building,
  AlertCircle,
  TrendingUp,
  Edit,
  Save,
  X,
  PlusCircle,
  Filter,
  Download,
  Eye,
  Clock,
  Send,
  UserPlus,
  Key,
  Image,
  Upload
} from "lucide-react";

const LicenseManagementSystem = () => {
  // Estados principais
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [theme, setTheme] = useState("light");
  const [session, setSession] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  
  // Dados do sistema (em memória, sem localStorage)
  const [clientes, setClientes] = useState([
    { id: 1, nome: "Fazenda São João", area: "100", semente: "Soja RR2", valor: 5000, telefone: "(11) 98765-4321" },
    { id: 2, nome: "Agropecuária Silva", area: "150", semente: "Milho BT", valor: 3500, telefone: "(19) 99876-5432" },
    { id: 3, nome: "Sítio Boa Vista", area: "80", semente: "Algodão RR", valor: 2000, telefone: "(15) 97654-3210" }
  ]);
  
  const [licencas, setLicencas] = useState([
    { id: 1, cliente: "Fazenda São João", licenca: "12345678", semente: "Soja RR2", dataHora: "2024-01-15 14:30", valor: 5000, pago: true, imagemSemente: null },
    { id: 2, cliente: "Agropecuária Silva", licenca: "87654321", semente: "Milho BT", dataHora: "2024-02-20 10:15", valor: 3500, pago: false, imagemSemente: null },
    { id: 3, cliente: "Sítio Boa Vista", licenca: "11223344", semente: "Algodão RR", dataHora: "2024-03-10 16:45", valor: 2000, pago: true, imagemSemente: null },
    { id: 4, cliente: "Fazenda São João", licenca: "99887766", semente: "Milho BT", dataHora: "2024-04-05 09:00", valor: 5000, pago: false, imagemSemente: null }
  ]);
  
  const [usuarios, setUsuarios] = useState([
    { id: 1, nome: "admin", senha: "1234", role: "Administrador" },
    { id: 2, nome: "usuario", senha: "senha123", role: "Operador" }
  ]);

  // Refs para impressão
  const printRef = useRef();

  // Função de notificação
  const showToast = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  // Função para formatar data e hora
  const getCurrentDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  };

  // Função para enviar por WhatsApp
  const enviarWhatsApp = (licenca) => {
    const mensagem = `*LICENÇA GERADA*\n\n` +
                    `Cliente: ${licenca.cliente}\n` +
                    `Semente: ${licenca.semente}\n` +
                    `Licença: ${licenca.licenca}\n` +
                    `Valor: R$ ${licenca.valor.toLocaleString()}\n` +
                    `Data/Hora: ${licenca.dataHora}\n` +
                    `Status: ${licenca.pago ? 'PAGO' : 'AGUARDANDO PAGAMENTO'}`;
    
    const cliente = clientes.find(c => c.nome === licenca.cliente);
    if (cliente && cliente.telefone) {
      const telefone = cliente.telefone.replace(/\D/g, '');
      const url = `https://wa.me/55${telefone}?text=${encodeURIComponent(mensagem)}`;
      window.open(url, '_blank');
      showToast("Abrindo WhatsApp...");
    } else {
      showToast("Telefone do cliente não encontrado!");
    }
  };

  // Função para imprimir histórico do cliente
  const imprimirHistoricoCliente = (cliente) => {
    const licencasCliente = licencas.filter(l => l.cliente === cliente.nome);
    
    // Preparar conteúdo para impressão
    const conteudo = `
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h1 style="text-align: center; color: #333;">Histórico de Licenças</h1>
        <h2 style="color: #555;">Cliente: ${cliente.nome}</h2>
        <p><strong>Área:</strong> ${cliente.area} ha</p>
        <p><strong>Telefone:</strong> ${cliente.telefone}</p>
        <hr style="margin: 15px 0;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f5f5f5;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Licença</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Semente</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Data/Hora</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: right;">Valor</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${licencasCliente.map(licenca => `
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">${licenca.licenca}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${licenca.semente}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${licenca.dataHora}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">R$ ${licenca.valor.toLocaleString()}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${licenca.pago ? 'PAGO' : 'PENDENTE'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <hr style="margin: 15px 0;">
        <div style="margin-top: 20px;">
          <p><strong>Total de Licenças:</strong> ${licencasCliente.length}</p>
          <p><strong>Valor Total:</strong> R$ ${licencasCliente.reduce((sum, l) => sum + l.valor, 0).toLocaleString()}</p>
          <p><strong>Valor Pago:</strong> R$ ${licencasCliente.filter(l => l.pago).reduce((sum, l) => sum + l.valor, 0).toLocaleString()}</p>
          <p><strong>Valor Pendente:</strong> R$ ${licencasCliente.filter(l => !l.pago).reduce((sum, l) => sum + l.valor, 0).toLocaleString()}</p>
        </div>
        <p style="margin-top: 30px; text-align: center; color: #888; font-size: 12px;">
          Emitido em: ${new Date().toLocaleString()}
        </p>
      </div>
    `;
    
    const ventanaImpresa = window.open('', '_blank');
    ventanaImpresa.document.write(conteudo);
    ventanaImpresa.document.close();
    ventanaImpresa.focus();
    ventanaImpresa.print();
    ventanaImpresa.close();
  };

  // Componente de Login
  const LoginScreen = () => {
    const [form, setForm] = useState({ nome: "", senha: "" });
    const [error, setError] = useState("");

    const handleLogin = (e) => {
      e.preventDefault();
      const user = usuarios.find(
        (u) => u.nome === form.nome && u.senha === form.senha
      );
      if (user) {
        setSession(user);
        showToast("Login realizado com sucesso!");
      } else {
        setError("Usuário ou senha inválidos!");
      }
    };

    return (
      <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
        <div className={`p-8 rounded-2xl shadow-2xl w-96 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}>
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-4">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
              Sistema de Licenças
            </h1>
            <p className={`mt-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Faça login para continuar
            </p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Usuário</label>
              <input
                type="text"
                placeholder="Digite seu usuário"
                className={`w-full px-4 py-3 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-gray-50 border-gray-300 text-gray-900'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Senha</label>
              <input
                type="password"
                placeholder="Digite sua senha"
                className={`w-full px-4 py-3 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-gray-50 border-gray-300 text-gray-900'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                value={form.senha}
                onChange={(e) => setForm({ ...form, senha: e.target.value })}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-100 text-red-700 rounded-lg">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <button
              onClick={handleLogin}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg"
            >
              Entrar no Sistema
            </button>

            <div className={`text-center text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              <p>Usuário demo: <span className="font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">admin</span></p>
              <p>Senha: <span className="font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">1234</span></p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Dashboard com relatório por cliente
  const Dashboard = () => {
    const totalClientes = clientes.length;
    const totalLicencas = licencas.length;
    const licencasPagas = licencas.filter(l => l.pago).length;
    const licencasPendentes = licencas.filter(l => !l.pago).length;
    const valorPago = licencas.filter(l => l.pago).reduce((sum, l) => sum + l.valor, 0);
    const valorPendente = licencas.filter(l => !l.pago).reduce((sum, l) => sum + l.valor, 0);

    // Relatório por cliente
    const relatorioClientes = clientes.map(cliente => {
      const licencasCliente = licencas.filter(l => l.cliente === cliente.nome);
      const pagas = licencasCliente.filter(l => l.pago);
      const pendentes = licencasCliente.filter(l => !l.pago);
      
      return {
        nome: cliente.nome,
        area: cliente.area,
        semente: cliente.semente,
        telefone: cliente.telefone,
        totalLicencas: licencasCliente.length,
        licencasPagas: pagas.length,
        licencasPendentes: pendentes.length,
        valorPago: pagas.reduce((sum, l) => sum + l.valor, 0),
        valorPendente: pendentes.reduce((sum, l) => sum + l.valor, 0),
        valorTotal: licencasCliente.reduce((sum, l) => sum + l.valor, 0)
      };
    });

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl text-white">
              <TrendingUp className="w-8 h-8" />
            </div>
            Dashboard
          </h2>
          <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Bem-vindo, {session?.nome}!
          </span>
        </div>

        {/* Cards de Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-xl transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Total de Clientes</p>
                <p className="text-3xl font-bold mt-2">{totalClientes}</p>
              </div>
              <Users className="w-12 h-12 text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white shadow-xl transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Total de Licenças</p>
                <p className="text-3xl font-bold mt-2">{totalLicencas}</p>
              </div>
              <FileText className="w-12 h-12 text-purple-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white shadow-xl transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Valor Recebido</p>
                <p className="text-3xl font-bold mt-2">R$ {valorPago.toLocaleString()}</p>
              </div>
              <DollarSign className="w-12 h-12 text-green-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl text-white shadow-xl transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100">Valor Pendente</p>
                <p className="text-3xl font-bold mt-2">R$ {valorPendente.toLocaleString()}</p>
              </div>
              <AlertCircle className="w-12 h-12 text-orange-200" />
            </div>
          </div>
        </div>

        {/* Relatório por Cliente */}
        <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-500" />
            Relatório por Cliente
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <th className="text-left py-3 px-4">Cliente</th>
                  <th className="text-left py-3 px-4">Área (ha)</th>
                  <th className="text-left py-3 px-4">Semente</th>
                  <th className="text-center py-3 px-4">Total Licenças</th>
                  <th className="text-center py-3 px-4">Pagas</th>
                  <th className="text-center py-3 px-4">Pendentes</th>
                  <th className="text-right py-3 px-4">Valor Pago</th>
                  <th className="text-right py-3 px-4">Valor Pendente</th>
                  <th className="text-right py-3 px-4">Total</th>
                </tr>
              </thead>
              <tbody>
                {relatorioClientes.map((cliente, index) => (
                  <tr key={index} className={`border-b ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}>
                    <td className="py-3 px-4 font-medium">{cliente.nome}</td>
                    <td className="py-3 px-4">{cliente.area}</td>
                    <td className="py-3 px-4">{cliente.semente}</td>
                    <td className="py-3 px-4 text-center">{cliente.totalLicencas}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                        {cliente.licencasPagas}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">
                        {cliente.licencasPendentes}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-green-600 font-semibold">
                      R$ {cliente.valorPago.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right text-orange-600 font-semibold">
                      R$ {cliente.valorPendente.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right font-bold">
                      R$ {cliente.valorTotal.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Gerenciamento de Clientes
  const ClientManagement = () => {
    const [form, setForm] = useState({ nome: "", valor: "", telefone: "" });
    const [editingId, setEditingId] = useState(null);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.nome || !form.valor || !form.telefone) {
        showToast("Por favor, preencha todos os campos!");
        return;
      }

      if (editingId) {
        setClientes(prev => prev.map(c => 
          c.id === editingId 
            ? { ...c, nome: form.nome, valor: parseFloat(form.valor), telefone: form.telefone }
            : c
        ));
        showToast("Cliente atualizado com sucesso!");
        setEditingId(null);
      } else {
        setClientes(prev => [...prev, { 
          id: Date.now(), 
          nome: form.nome, 
          valor: parseFloat(form.valor),
          telefone: form.telefone
        }]);
        showToast("Cliente adicionado com sucesso!");
      }
      
      setForm({ nome: "", valor: "", telefone: "" });
    };

    const handleEdit = (cliente) => {
      setForm({ nome: cliente.nome, valor: cliente.valor, telefone: cliente.telefone });
      setEditingId(cliente.id);
    };

    const handleDelete = (id) => {
      if (window.confirm("Tem certeza que deseja excluir este cliente?")) {
        setClientes(prev => prev.filter(c => c.id !== id));
        showToast("Cliente excluído com sucesso!");
      }
    };

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white">
              <Users className="w-8 h-8" />
            </div>
            Gerenciamento de Clientes
          </h2>
        </div>

        {/* Formulário */}
        <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            {editingId ? <Edit className="w-5 h-5" /> : <PlusCircle className="w-5 h-5" />}
            {editingId ? 'Editar Cliente' : 'Adicionar Novo Cliente'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Nome do Cliente"
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Valor da Licença"
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={form.valor}
              onChange={(e) => setForm({ ...form, valor: e.target.value })}
              required
            />
            <input
              type="tel"
              placeholder="Telefone (WhatsApp)"
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={form.telefone}
              onChange={(e) => setForm({ ...form, telefone: e.target.value })}
              required
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {editingId ? 'Atualizar' : 'Adicionar'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({ nome: "", valor: "", telefone: "" });
                  }}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Lista de Clientes */}
        <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-lg font-semibold mb-4">Lista de Clientes ({clientes.length})</h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <th className="text-left py-3 px-4">Nome</th>
                  <th className="text-left py-3 px-4">Valor</th>
                  <th className="text-left py-3 px-4">Telefone</th>
                  <th className="text-center py-3 px-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((cliente) => (
                  <tr key={cliente.id} className={`border-b ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}>
                    <td className="py-3 px-4 font-medium">{cliente.nome}</td>
                    <td className="py-3 px-4">R$ {cliente.valor?.toLocaleString()}</td>
                    <td className="py-3 px-4">{cliente.telefone}</td>
                    <td className="py-3 px-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(cliente)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(cliente.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Gerenciamento de Licenças
  const LicenseManagement = () => {
    const [form, setForm] = useState({
      cliente: "",
      semente: "",
      licenca: "",
      imagemSemente: null
    });

    const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setForm({ ...form, imagemSemente: event.target.result });
        };
        reader.readAsDataURL(file);
      }
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.cliente || !form.semente || !form.licenca) {
        showToast("Por favor, preencha todos os campos!");
        return;
      }

      const clienteData = clientes.find(c => c.nome === form.cliente);
      if (!clienteData) {
        showToast("Cliente não encontrado!");
        return;
      }

      const novaLicenca = {
        id: Date.now(),
        cliente: form.cliente,
        licenca: form.licenca,
        semente: form.semente,
        dataHora: getCurrentDateTime(),
        valor: clienteData.valor,
        pago: false,
        imagemSemente: form.imagemSemente
      };

      setLicencas(prev => [...prev, novaLicenca]);
      showToast("Licença criada com sucesso!");
      
      // Perguntar se deseja enviar por WhatsApp
      if (window.confirm("Deseja enviar a licença por WhatsApp?")) {
        enviarWhatsApp(novaLicenca);
      }
      
      setForm({ cliente: "", semente: "", licenca: "", imagemSemente: null });
    };

    const handlePagamento = (id) => {
      const licenca = licencas.find(l => l.id === id);
      if (!licenca.pago) {
        setLicencas(prev => prev.map(l => 
          l.id === id ? { ...l, pago: true } : l
        ));
        showToast("Pagamento confirmado!");
      } else {
        showToast("Pagamento já foi confirmado e não pode ser alterado!");
      }
    };

    const handleDelete = (id) => {
      if (window.confirm("Tem certeza que deseja excluir esta licença?")) {
        setLicencas(prev => prev.filter(l => l.id !== id));
        showToast("Licença excluída com sucesso!");
      }
    };

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl text-white">
              <FileText className="w-8 h-8" />
            </div>
            Gerenciamento de Licenças
          </h2>
        </div>

        {/* Formulário de Nova Licença */}
        <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <PlusCircle className="w-5 h-5" />
            Criar Nova Licença
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={form.cliente}
              onChange={(e) => setForm({ ...form, cliente: e.target.value })}
              required
            >
              <option value="">Selecione o Cliente</option>
              {clientes.map(c => (
                <option key={c.id} value={c.nome}>{c.nome}</option>
              ))}
            </select>
            
            <input
              type="text"
              placeholder="Número da Semente"
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={form.semente}
              onChange={(e) => setForm({ ...form, semente: e.target.value })}
              required
            />
            
            <input
              type="text"
              placeholder="Número da Licença"
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={form.licenca}
              onChange={(e) => setForm({ ...form, licenca: e.target.value })}
              required
            />
            
            <div className="md:col-span-3">
              <label className="block text-sm font-medium mb-2">Imagem da Semente (Opcional)</label>
              <div className="flex items-center gap-4">
                <label className={`flex-1 px-4 py-2 rounded-lg border flex items-center justify-center cursor-pointer ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-gray-50 border-gray-300'
                } hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors`}>
                  <Upload className="w-4 h-4 mr-2" />
                  Selecionar Imagem
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                {form.imagemSemente && (
                  <div className="relative">
                    <img src={form.imagemSemente} alt="Preview" className="w-16 h-16 object-cover rounded-lg border" />
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, imagemSemente: null })}
                      className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              Criar Licença
            </button>
          </form>
        </div>

        {/* Lista de Licenças */}
        <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-lg font-semibold mb-4">Lista de Licenças ({licencas.length})</h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <th className="text-left py-3 px-4">Licença</th>
                  <th className="text-left py-3 px-4">Cliente</th>
                  <th className="text-left py-3 px-4">Semente</th>
                  <th className="text-left py-3 px-4">Data/Hora</th>
                  <th className="text-left py-3 px-4">Valor</th>
                  <th className="text-center py-3 px-4">Pagamento</th>
                  <th className="text-center py-3 px-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {licencas.map((licenca) => (
                  <tr key={licenca.id} className={`border-b ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}>
                    <td className="py-3 px-4 font-mono">{licenca.licenca}</td>
                    <td className="py-3 px-4">{licenca.cliente}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {licenca.imagemSemente ? (
                          <img src={licenca.imagemSemente} alt="Semente" className="w-8 h-8 object-cover rounded" />
                        ) : (
                          <Image className="w-5 h-5 text-gray-400" />
                        )}
                        {licenca.semente}
                      </div>
                    </td>
                    <td className="py-3 px-4">{licenca.dataHora}</td>
                    <td className="py-3 px-4">R$ {licenca.valor?.toLocaleString()}</td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handlePagamento(licenca.id)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                          licenca.pago 
                            ? 'bg-green-100 text-green-800 cursor-default' 
                            : 'bg-orange-100 text-orange-800 hover:bg-orange-200 cursor-pointer'
                        }`}
                        disabled={licenca.pago}
                      >
                        {licenca.pago ? 'PAGO' : 'PENDENTE'}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => enviarWhatsApp(licenca)}
                          className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                          title="Enviar por WhatsApp"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            const cliente = clientes.find(c => c.nome === licenca.cliente);
                            if (cliente) {
                              imprimirHistoricoCliente(cliente);
                            }
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Imprimir Histórico"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(licenca.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Área oculta para impressão */}
        <div ref={printRef} className="hidden"></div>
      </div>
    );
  };

  // Gerenciamento de Usuários
  const UserManagement = () => {
    const [form, setForm] = useState({ nome: "", senha: "" });
    const [editingId, setEditingId] = useState(null);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.nome || !form.senha) {
        showToast("Por favor, preencha todos os campos!");
        return;
      }

      if (editingId) {
        setUsuarios(prev => prev.map(u => 
          u.id === editingId 
            ? { ...u, nome: form.nome, senha: form.senha }
            : u
        ));
        showToast("Usuário atualizado com sucesso!");
        setEditingId(null);
      } else {
        setUsuarios(prev => [...prev, { 
          id: Date.now(), 
          nome: form.nome,
          senha: form.senha,
          role: "Operador"
        }]);
        showToast("Usuário criado com sucesso!");
      }
      
      setForm({ nome: "", senha: "" });
    };

    const handleEdit = (usuario) => {
      setForm({ nome: usuario.nome, senha: usuario.senha });
      setEditingId(usuario.id);
    };

    const handleDelete = (id) => {
      const usuario = usuarios.find(u => u.id === id);
      if (usuario.nome === "admin") {
        showToast("Não é possível excluir o usuário admin!");
        return;
      }
      
      if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
        setUsuarios(prev => prev.filter(u => u.id !== id));
        showToast("Usuário excluído com sucesso!");
      }
    };

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-white">
              <UserPlus className="w-8 h-8" />
            </div>
            Gerenciamento de Usuários
          </h2>
        </div>

        {/* Formulário */}
        <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            {editingId ? <Edit className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            {editingId ? 'Editar Usuário' : 'Criar Novo Usuário'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Nome de Usuário"
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Senha"
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={form.senha}
              onChange={(e) => setForm({ ...form, senha: e.target.value })}
              required
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {editingId ? 'Atualizar' : 'Criar'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({ nome: "", senha: "" });
                  }}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Lista de Usuários */}
        <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-lg font-semibold mb-4">Lista de Usuários ({usuarios.length})</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <th className="text-left py-3 px-4">Usuário</th>
                  <th className="text-left py-3 px-4">Função</th>
                  <th className="text-center py-3 px-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.id} className={`border-b ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}>
                    <td className="py-3 px-4 font-medium flex items-center gap-2">
                      <Key className="w-4 h-4 text-gray-400" />
                      {usuario.nome}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        usuario.role === 'Administrador' 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {usuario.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(usuario)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(usuario.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          disabled={usuario.nome === "admin"}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Buscar Cliente
  const SearchClient = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCliente, setSelectedCliente] = useState(null);

    const handleSearch = () => {
      const cliente = clientes.find(c => 
        c.nome.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSelectedCliente(cliente);
      if (!cliente) {
        showToast("Cliente não encontrado!");
      }
    };

    const clienteLicencas = selectedCliente 
      ? licencas.filter(l => l.cliente === selectedCliente.nome)
      : [];

    const valorTotal = clienteLicencas.reduce((sum, l) => sum + l.valor, 0);
    const valorPago = clienteLicencas.filter(l => l.pago).reduce((sum, l) => sum + l.valor, 0);
    const valorPendente = clienteLicencas.filter(l => !l.pago).reduce((sum, l) => sum + l.valor, 0);

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white">
              <Search className="w-8 h-8" />
            </div>
            Buscar Cliente
          </h2>
        </div>

        {/* Busca */}
        <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Digite o nome do cliente..."
              className={`flex-1 px-4 py-3 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-gray-50 border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              onClick={handleSearch}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all flex items-center gap-2 shadow-lg"
            >
              <Search className="w-5 h-5" />
              Buscar
            </button>
          </div>
        </div>

        {/* Resultado da Busca */}
        {selectedCliente && (
          <>
            <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Building className="w-6 h-6" />
                  Dados do Cliente
                </h3>
                <button
                  onClick={() => imprimirHistoricoCliente(selectedCliente)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir Histórico
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Nome</p>
                  <p className="font-semibold text-lg">{selectedCliente.nome}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Área (ha)</p>
                  <p className="font-semibold text-lg">{selectedCliente.area}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Semente</p>
                  <p className="font-semibold text-lg">{selectedCliente.semente}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Valor da Licença</p>
                  <p className="font-semibold text-lg">R$ {selectedCliente.valor?.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Telefone</p>
                  <p className="font-semibold text-lg">{selectedCliente.telefone}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <p className="text-sm text-gray-500">Total em Licenças</p>
                  <p className="text-2xl font-bold">R$ {valorTotal.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Valor Pago</p>
                  <p className="text-2xl font-bold text-green-600">R$ {valorPago.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Valor Pendente</p>
                  <p className="text-2xl font-bold text-orange-600">R$ {valorPendente.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-xl shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6" />
                Histórico de Licenças ({clienteLicencas.length})
              </h3>
              {clienteLicencas.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                        <th className="text-left py-3 px-4">Licença</th>
                        <th className="text-left py-3 px-4">Semente</th>
                        <th className="text-left py-3 px-4">Data/Hora</th>
                        <th className="text-left py-3 px-4">Valor</th>
                        <th className="text-center py-3 px-4">Status</th>
                        <th className="text-center py-3 px-4">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clienteLicencas.map((licenca) => (
                        <tr key={licenca.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-100'}`}>
                          <td className="py-3 px-4 font-mono">{licenca.licenca}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              {licenca.imagemSemente ? (
                                <img src={licenca.imagemSemente} alt="Semente" className="w-8 h-8 object-cover rounded" />
                              ) : (
                                <Image className="w-5 h-5 text-gray-400" />
                              )}
                              {licenca.semente}
                            </div>
                          </td>
                          <td className="py-3 px-4">{licenca.dataHora}</td>
                          <td className="py-3 px-4">R$ {licenca.valor?.toLocaleString()}</td>
                          <td className="py-3 px-4 text-center">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              licenca.pago 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-orange-100 text-orange-800'
                            }`}>
                              {licenca.pago ? 'PAGO' : 'PENDENTE'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={() => enviarWhatsApp(licenca)}
                              className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                              title="Enviar por WhatsApp"
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">Nenhuma licença encontrada para este cliente.</p>
              )}
            </div>
          </>
        )}
        
        {/* Área oculta para impressão */}
        <div ref={printRef} className="hidden"></div>
      </div>
    );
  };

  // Layout Principal
  const pages = {
    dashboard: <Dashboard />,
    clientes: <ClientManagement />,
    licencas: <LicenseManagement />,
    usuarios: <UserManagement />,
    buscar: <SearchClient />
  };

  if (!session) {
    return <LoginScreen />;
  }

  return (
    <div className={`min-h-screen flex ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Sidebar */}
      <div className={`w-64 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-xl rounded-r-2xl`}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Sistema</h1>
              <p className="text-xs text-gray-500">Gestão de Licenças</p>
            </div>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setCurrentPage("dashboard")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentPage === "dashboard"
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg'
                  : theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <Home className="w-5 h-5" />
              Dashboard
            </button>

            <button
              onClick={() => setCurrentPage("clientes")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentPage === "clientes"
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                  : theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <Users className="w-5 h-5" />
              Clientes
            </button>

            <button
              onClick={() => setCurrentPage("licencas")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentPage === "licencas"
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                  : theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <FileText className="w-5 h-5" />
              Licenças
            </button>

            <button
              onClick={() => setCurrentPage("usuarios")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentPage === "usuarios"
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                  : theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <UserPlus className="w-5 h-5" />
              Usuários
            </button>

            <button
              onClick={() => setCurrentPage("buscar")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentPage === "buscar"
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                  : theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <Search className="w-5 h-5" />
              Buscar Cliente
            </button>

            <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                Tema {theme === 'light' ? 'Escuro' : 'Claro'}
              </button>

              <button
                onClick={() => {
                  setSession(null);
                  showToast("Logout realizado!");
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
              >
                <LogOut className="w-5 h-5" />
                Sair
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 p-8 overflow-auto">
        {pages[currentPage]}
      </div>

      {/* Notificação Toast */}
      {showNotification && (
        <div className="fixed bottom-4 right-4 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg shadow-2xl animate-slideUp">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            {notificationMessage}
          </div>
        </div>
      )}

      {/* Animações CSS */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default LicenseManagementSystem;
