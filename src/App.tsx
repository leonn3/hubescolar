import { useState } from 'react';
import { 
  BookOpen, Users, Calendar, MessageCircle, Bell, 
  Plus, CheckCircle, Clock, Award, 
  Home, FileText, Settings, 
  ArrowRight, Edit3, Send
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'parent' | 'student' | 'admin';
  avatar: string;
  school: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'completed';
  turma?: string;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  value?: number;
  type: 'free' | 'paid';
}

interface Message {
  id: string;
  from: string;
  text: string;
  time: string;
  isMine: boolean;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Prof. Ana Silva',
    email: 'ana.silva@violet.edu',
    role: 'teacher',
    avatar: '👩‍🏫',
    school: 'Colégio Violet'
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    email: 'carlos.mendes@gmail.com',
    role: 'parent',
    avatar: '👨',
    school: 'Colégio Violet'
  },
  {
    id: '3',
    name: 'Laura Oliveira',
    email: 'laura.oliveira@violet.edu',
    role: 'student',
    avatar: '👧',
    school: 'Colégio Violet'
  },
  {
    id: '4',
    name: 'Dr. Roberto Lima',
    email: 'roberto.lima@violet.edu',
    role: 'admin',
    avatar: '👔',
    school: 'Colégio Violet'
  }
];

const mockTasks: Task[] = [
  { id: 't1', title: 'Redação sobre Meio Ambiente', description: 'Escrever 300 palavras', dueDate: '2025-01-18', status: 'pending', turma: '6º Ano A' },
  { id: 't2', title: 'Exercícios de Matemática - Capítulo 3', description: 'Páginas 45-47', dueDate: '2025-01-20', status: 'pending', turma: '6º Ano A' },
  { id: 't3', title: 'Apresentação de História', description: 'Império Romano', dueDate: '2025-01-22', status: 'completed', turma: '6º Ano A' },
];

const mockEvents: Event[] = [
  { id: 'e1', title: 'Feira de Ciências', description: 'Apresentação de projetos', date: '2025-01-25', value: 0, type: 'free' },
  { id: 'e2', title: 'Passeio ao Museu', description: 'Visita ao Museu de História Natural', date: '2025-01-28', value: 45, type: 'paid' },
  { id: 'e3', title: 'Reunião de Pais', description: 'Bimestre 1', date: '2025-02-01', value: 0, type: 'free' },
];

const mockMessages: Message[] = [
  { id: 'm1', from: 'Prof. Ana Silva', text: 'O relatório do Pedro está pronto. Ele teve um ótimo desempenho em Matemática!', time: '14:32', isMine: false },
  { id: 'm2', from: 'Eu', text: 'Muito obrigado! Posso ver os detalhes?', time: '14:35', isMine: true },
  { id: 'm3', from: 'Prof. Ana Silva', text: 'Claro, vou te enviar o link do relatório completo.', time: '14:37', isMine: false },
];

const mockNotifications: Notification[] = [
  { id: 'n1', title: 'Nova tarefa', message: 'Matemática: Exercícios de frações', time: 'agora', read: false },
  { id: 'n2', title: 'Evento', message: 'Feira de ciências amanhã', time: '1h atrás', read: true },
  { id: 'n3', title: 'Relatório', message: 'Seu relatório de aula foi aprovado', time: '3h atrás', read: false },
];

function App() {
  const [currentUser, setCurrentUser] = useState<User>(mockUsers[0]);
  const [currentView, setCurrentView] = useState<'dashboard' | 'register-aula' | 'tasks' | 'events' | 'chat' | 'content' | 'reports' | 'admin'>('dashboard');
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [events] = useState<Event[]>(mockEvents);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [newMessage, setNewMessage] = useState('');
  const [selectedChat, setSelectedChat] = useState('Prof. Ana Silva');
  const [aulaTitle, setAulaTitle] = useState('');
  const [aulaDesc, setAulaDesc] = useState('');
  const [selectedTurma, setSelectedTurma] = useState('6º Ano A');
  const [showAIResponse, setShowAIResponse] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleGenerateAI = () => {
    if (!aulaTitle) {
      showToastMessage('Por favor, insira um título primeiro');
      return;
    }
    
    const aiSuggestions = [
      `Aula de ${aulaTitle}: Hoje trabalhamos conceitos fundamentais sobre o tema. Os alunos demonstraram bom engajamento durante as atividades práticas. Sugiro reforço em exercícios de fixação para a próxima aula.`,
      `Resumo da aula: Introduzimos o assunto ${aulaTitle}. Os estudantes participaram ativamente das discussões em grupo. Pontos positivos: boa interação. Pontos de melhoria: alguns alunos precisam de atenção individual.`,
      `Relatório pedagógico: Aula sobre ${aulaTitle} foi muito produtiva. 100% dos alunos completaram as atividades propostas. Próximos passos: avaliação formativa na próxima semana.`
    ];
    
    const randomSuggestion = aiSuggestions[Math.floor(Math.random() * aiSuggestions.length)];
    setAulaDesc(randomSuggestion);
    setShowAIResponse(true);
    showToastMessage('Sugestão de IA gerada com sucesso!');
  };

  const handleSaveAula = () => {
    if (!aulaTitle || !aulaDesc) {
      showToastMessage('Preencha título e descrição');
      return;
    }
    
    showToastMessage('Aula registrada com sucesso! Relatório salvo no sistema.');
    setAulaTitle('');
    setAulaDesc('');
    setShowAIResponse(false);
    
    // Add to notifications
    const newNotif: Notification = {
      id: Date.now().toString(),
      title: 'Aula Registrada',
      message: `Aula de ${aulaTitle} foi registrada`,
      time: 'agora',
      read: false
    };
    setNotifications([newNotif, ...notifications]);
  };

  const toggleTaskStatus = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id 
        ? { ...task, status: task.status === 'pending' ? 'completed' : 'pending' } 
        : task
    ));
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    const newMsg: Message = {
      id: Date.now().toString(),
      from: 'Eu',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMine: true
    };
    
    setMessages([...messages, newMsg]);
    setNewMessage('');
    
    // Simulate reply
    setTimeout(() => {
      const replies = [
        'Entendido, obrigado pela informação!',
        'Vou verificar isso com o aluno hoje.',
        'Perfeito, vou anotar isso no relatório.'
      ];
      const replyText = replies[Math.floor(Math.random() * replies.length)];
      
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        from: selectedChat,
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMine: false
      };
      setMessages(prev => [...prev, reply]);
    }, 1200);
  };

  const handlePayEvent = (event: Event) => {
    showToastMessage(`Pagamento via PIX de R$ ${event.value} processado com sucesso! Comprovante enviado por email.`);
    
    // Update event somehow but for demo
    setTimeout(() => {
      showToastMessage('Inscrição confirmada! 🎉');
    }, 1800);
  };

  const getMenuItems = () => {
    const commonItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home, color: 'violet' },
    ];

    if (currentUser.role === 'teacher') {
      return [
        ...commonItems,
        { id: 'register-aula', label: 'Registro de Aula', icon: BookOpen, color: 'violet' },
        { id: 'tasks', label: 'Tarefas', icon: FileText, color: 'emerald' },
        { id: 'chat', label: 'Mensagens', icon: MessageCircle, color: 'amber' },
        { id: 'content', label: 'Conteúdo Semanal', icon: Edit3, color: 'sky' },
        { id: 'reports', label: 'Relatórios', icon: Award, color: 'rose' },
      ];
    } else if (currentUser.role === 'parent') {
      return [
        ...commonItems,
        { id: 'tasks', label: 'Acompanhar Filho', icon: FileText, color: 'emerald' },
        { id: 'events', label: 'Eventos', icon: Calendar, color: 'orange' },
        { id: 'chat', label: 'Falar com Professor', icon: MessageCircle, color: 'amber' },
        { id: 'reports', label: 'Desempenho', icon: Award, color: 'rose' },
      ];
    } else if (currentUser.role === 'student') {
      return [
        ...commonItems,
        { id: 'tasks', label: 'Minhas Tarefas', icon: FileText, color: 'emerald' },
        { id: 'content', label: 'Conteúdo da Semana', icon: BookOpen, color: 'sky' },
        { id: 'events', label: 'Eventos', icon: Calendar, color: 'orange' },
      ];
    } else {
      return [
        ...commonItems,
        { id: 'admin', label: 'Administração', icon: Settings, color: 'purple' },
        { id: 'reports', label: 'Relatórios Gerais', icon: Award, color: 'rose' },
        { id: 'events', label: 'Gestão de Eventos', icon: Calendar, color: 'orange' },
      ];
    }
  };

  const menuItems = getMenuItems();

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">Bem-vindo, {currentUser.name.split(' ')[0]}!</h1>
              <p className="text-slate-500 mt-1">Colégio Violet • {currentUser.role === 'teacher' ? 'Professor' : currentUser.role === 'parent' ? 'Responsável' : currentUser.role === 'student' ? 'Aluno' : 'Administrador'}</p>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-medium">Turmas</p>
                    <p className="text-5xl font-semibold text-slate-900 mt-2">3</p>
                  </div>
                  <div className="h-12 w-12 bg-violet-100 text-violet-600 rounded-2xl flex items-center justify-center">
                    <Users className="h-6 w-6" />
                  </div>
                </div>
                <div className="mt-6 text-emerald-500 text-sm flex items-center gap-1">
                  <span className="font-medium">+1 esta semana</span>
                </div>
              </div>
              
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-medium">Tarefas Pendentes</p>
                    <p className="text-5xl font-semibold text-slate-900 mt-2">{tasks.filter(t => t.status === 'pending').length}</p>
                  </div>
                  <div className="h-12 w-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
                    <Clock className="h-6 w-6" />
                  </div>
                </div>
                <div className="mt-6 text-rose-500 text-sm flex items-center gap-1">
                  <span className="font-medium">2 precisam de atenção</span>
                </div>
              </div>
              
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-medium">Eventos</p>
                    <p className="text-5xl font-semibold text-slate-900 mt-2">{events.length}</p>
                  </div>
                  <div className="h-12 w-12 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center">
                    <Calendar className="h-6 w-6" />
                  </div>
                </div>
                <div className="mt-6 text-emerald-500 text-sm flex items-center gap-1">
                  <span className="font-medium">Próximo em 4 dias</span>
                </div>
              </div>
              
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-medium">Notificações</p>
                    <p className="text-5xl font-semibold text-slate-900 mt-2">{notifications.filter(n => !n.read).length}</p>
                  </div>
                  <div className="h-12 w-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center">
                    <Bell className="h-6 w-6" />
                  </div>
                </div>
                <div className="mt-6 text-violet-600 text-sm flex items-center gap-1 cursor-pointer" onClick={() => setCurrentView('chat')}>
                  Ver todas <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Upcoming Events */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-lg flex items-center gap-2"><Calendar className="h-5 w-5 text-orange-500" />Próximos Eventos</h3>
                  <button onClick={() => setCurrentView('events')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 transition-colors text-slate-600 rounded-2xl flex items-center gap-1">
                    Ver todos
                  </button>
                </div>
                
                <div className="space-y-4">
                  {events.slice(0, 3).map(event => (
                    <div key={event.id} className="flex gap-4 border-l-2 border-orange-200 pl-4 hover:border-orange-400 transition-colors group">
                      <div className="flex-shrink-0 text-center">
                        <div className="text-xs font-mono text-slate-400">JAN</div>
                        <div className="text-3xl font-semibold text-slate-800 -mt-1">{event.date.slice(8,10)}</div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-slate-900 group-hover:text-orange-600 transition-colors">{event.title}</p>
                            <p className="text-sm text-slate-500 line-clamp-1">{event.description}</p>
                          </div>
                          {event.value && event.value > 0 && <div className="text-xs font-medium px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-xl">R${event.value}</div>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Recent Activity */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6">
                <h3 className="font-semibold text-lg mb-6 flex items-center gap-2"><Clock className="h-5 w-5" />Atividade Recente</h3>
                
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-2xl bg-violet-100 flex items-center justify-center flex-shrink-0">📚</div>
                    <div className="flex-1">
                      <div className="text-sm"><span className="font-semibold">Você</span> registrou uma nova aula de <span className="font-medium">Matemática</span></div>
                      <div className="text-xs text-slate-500 mt-0.5">Há 2 horas • 6º Ano A</div>
                    </div>
                    <div className="text-emerald-500 text-xs font-medium self-center">OK</div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-2xl bg-sky-100 flex items-center justify-center flex-shrink-0">👦</div>
                    <div className="flex-1">
                      <div className="text-sm">Pedro completou a <span className="font-medium">tarefa de Ciências</span></div>
                      <div className="text-xs text-slate-500 mt-0.5">Há 5 horas</div>
                    </div>
                    <div className="text-emerald-500 text-xs font-medium self-center">OK</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Tasks preview */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-lg">Tarefas Pendentes</h3>
                <button onClick={() => setCurrentView('tasks')} className="text-violet-600 hover:text-violet-700 text-sm flex items-center gap-1">Gerenciar todas <ArrowRight className="w-4 h-4" /></button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tasks.filter(t => t.status === 'pending').slice(0, 4).map(task => (
                  <div key={task.id} className="border border-slate-100 bg-slate-50 rounded-2xl p-4 flex gap-3 items-center group">
                    <input 
                      type="checkbox" 
                      checked={false}
                      onChange={() => toggleTaskStatus(task.id)}
                      className="w-5 h-5 accent-violet-600"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-800 truncate">{task.title}</p>
                      <p className="text-xs text-slate-500">{task.dueDate}</p>
                    </div>
                    <div className="text-[10px] font-mono bg-white shadow-sm px-2 py-1 rounded-lg text-slate-400 group-hover:text-slate-500">{task.turma}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 'register-aula':
        return (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-violet-600 text-white p-3 rounded-2xl">
                  <BookOpen className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight">Registro de Aula</h2>
                  <p className="text-slate-500">Registre o que foi trabalhado hoje</p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Turma</label>
                  <select 
                    value={selectedTurma} 
                    onChange={(e) => setSelectedTurma(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-violet-300 text-base"
                  >
                    <option value="6º Ano A">6º Ano A</option>
                    <option value="7º Ano B">7º Ano B</option>
                    <option value="8º Ano A">8º Ano A</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Título da Aula</label>
                  <input 
                    type="text" 
                    value={aulaTitle}
                    onChange={(e) => setAulaTitle(e.target.value)}
                    placeholder="Ex: Introdução à Álgebra Linear"
                    className="w-full border border-slate-200 focus:border-violet-400 rounded-2xl px-5 py-4 text-lg placeholder:text-slate-400"
                  />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-slate-700">Descrição / Relatório</label>
                    <button 
                      onClick={handleGenerateAI}
                      className="flex items-center gap-2 text-xs bg-violet-50 hover:bg-violet-100 px-5 py-2 rounded-3xl text-violet-700 transition-all active:scale-[0.985]"
                    >
                      <span>✦</span> GERAR COM IA
                    </button>
                  </div>
                  
                  <textarea 
                    value={aulaDesc}
                    onChange={(e) => setAulaDesc(e.target.value)}
                    rows={8}
                    placeholder="Descreva o que foi ensinado, como os alunos reagiram, observações pedagógicas..."
                    className="w-full border border-slate-200 focus:border-violet-400 rounded-3xl px-5 py-5 text-base resize-y min-h-[210px]"
                  />
                  
                  {showAIResponse && (
                    <div className="mt-3 text-xs bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-700 flex items-start gap-3">
                      <div>🤖</div>
                      <div>
                        <div className="font-medium mb-1">Sugestão de IA</div>
                        <div className="opacity-80">Este texto foi estruturado automaticamente com base nas melhores práticas pedagógicas.</div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={handleSaveAula}
                    className="flex-1 bg-violet-600 hover:bg-violet-700 transition-colors text-white h-14 rounded-3xl text-lg font-medium flex items-center justify-center gap-2 active:scale-[0.985]"
                  >
                    <CheckCircle className="h-5 w-5" /> SALVAR REGISTRO
                  </button>
                  
                  <button 
                    onClick={() => {
                      setAulaTitle('');
                      setAulaDesc('');
                      setShowAIResponse(false);
                    }}
                    className="px-8 border border-slate-300 rounded-3xl text-slate-500 hover:bg-slate-50"
                  >
                    Limpar
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'tasks':
        return (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-semibold tracking-tighter">Tarefas e Deveres</h2>
              {currentUser.role === 'teacher' && (
                <button onClick={() => showToastMessage('Nova tarefa criada (demo)')} className="flex items-center gap-2 bg-white border border-slate-300 px-6 py-3 rounded-3xl hover:bg-slate-50">
                  <Plus className="h-4 w-4" /> Nova Tarefa
                </button>
              )}
            </div>
            
            <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden">
              {tasks.map((task, idx) => (
                <div key={task.id} className={`flex items-center gap-5 px-7 py-5 border-b last:border-none ${idx % 2 === 0 ? 'bg-slate-50' : ''}`}>
                  <input 
                    type="checkbox" 
                    checked={task.status === 'completed'}
                    onChange={() => toggleTaskStatus(task.id)}
                    className="w-6 h-6 accent-violet-500"
                  />
                  
                  <div className="flex-1">
                    <div className={`font-medium ${task.status === 'completed' ? 'line-through text-slate-400' : ''}`}>{task.title}</div>
                    <div className="text-slate-500 text-sm">{task.description}</div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xs text-slate-400">ENTREGA</div>
                    <div className="font-mono text-sm">{task.dueDate}</div>
                  </div>
                  
                  {task.turma && <div className="bg-slate-100 text-slate-500 text-xs px-4 py-2.5 rounded-3xl font-medium">{task.turma}</div>}
                </div>
              ))}
            </div>
            
            {currentUser.role === 'parent' && (
              <div className="mt-8 bg-white border border-violet-100 p-8 rounded-3xl">
                <div className="flex gap-4 items-center">
                  <div className="text-4xl">👦</div>
                  <div>
                    <div className="font-medium">Desempenho de Pedro Mendes</div>
                    <div className="text-emerald-600">Muito bom em Matemática • Regular em Português</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
        
      case 'events':
        return (
          <div>
            <h2 className="text-3xl font-semibold tracking-tighter mb-8">Eventos Escolares</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map(event => (
                <div key={event.id} className="bg-white border border-slate-200 rounded-3xl p-7 flex flex-col">
                  <div className="flex justify-between">
                    <div>
                      <div className="uppercase text-xs tracking-widest text-orange-400 font-medium">EVENTO</div>
                      <h3 className="text-2xl font-semibold mt-2 leading-none">{event.title}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-400">DATA</div>
                      <div className="font-semibold text-xl text-slate-700">{event.date}</div>
                    </div>
                  </div>
                  
                  <p className="mt-auto pt-8 text-slate-600 text-[15px]">{event.description}</p>
                  
                  <div className="mt-8 flex items-center justify-between border-t pt-6">
                    {event.type === 'paid' && event.value ? (
                      <div>
                        <div className="text-xs text-slate-400">VALOR</div>
                        <div className="font-semibold text-2xl">R$ {event.value}</div>
                      </div>
                    ) : (
                      <div className="text-emerald-600 font-medium">Evento Gratuito</div>
                    )}
                    
                    <button 
                      onClick={() => event.type === 'paid' && event.value ? handlePayEvent(event) : showToastMessage('Inscrição confirmada!')}
                      className="bg-slate-900 text-white px-8 py-3.5 rounded-3xl text-sm hover:bg-black transition-colors"
                    >
                      {event.type === 'paid' ? 'PAGAR COM PIX' : 'CONFIRMAR PRESENÇA'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 'chat':
        return (
          <div className="flex h-[calc(100vh-140px)] bg-white border border-slate-200 rounded-3xl overflow-hidden">
            {/* Chat list */}
            <div className="w-80 border-r border-slate-100 flex-shrink-0 flex flex-col">
              <div className="p-6 border-b">
                <div className="relative">
                  <input type="text" placeholder="Buscar conversas..." className="w-full bg-slate-100 border-0 rounded-3xl py-3 pl-12 text-sm" />
                  <MessageCircle className="absolute left-5 top-3.5 text-slate-400 h-4 w-4" />
                </div>
              </div>
              
              <div className="flex-1 overflow-auto">
                {['Prof. Ana Silva', 'Coordenadora Beatriz', 'Prof. Lucas Mendes'].map((person, index) => (
                  <div 
                    key={index}
                    onClick={() => setSelectedChat(person)}
                    className={`px-6 py-5 flex gap-4 items-center border-b cursor-pointer hover:bg-slate-50 transition-all ${selectedChat === person ? 'bg-violet-50' : ''}`}
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-purple-400 to-violet-500 text-white rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
                      {person.includes('Prof') ? '👩‍🏫' : '👨‍🏫'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{person}</div>
                      <div className="text-xs text-slate-500 truncate">última mensagem há pouco</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Chat area */}
            <div className="flex-1 flex flex-col">
              <div className="px-6 py-5 border-b flex items-center gap-3">
                <div className="w-8 h-8 bg-violet-600 rounded-2xl flex items-center justify-center text-white text-lg">👩‍🏫</div>
                <div>
                  <div className="font-semibold">{selectedChat}</div>
                  <div className="text-xs text-emerald-500 flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    online
                  </div>
                </div>
              </div>
              
              <div className="flex-1 p-6 overflow-auto space-y-7 bg-slate-50">
                {messages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.isMine ? 'justify-end' : ''}`}>
                    <div className={`max-w-[70%] rounded-3xl px-5 py-3.5 ${msg.isMine 
                      ? 'bg-violet-600 text-white rounded-br-none' 
                      : 'bg-white shadow-sm border border-slate-100 rounded-bl-none'}`}>
                      <div className={`text-sm leading-relaxed ${msg.isMine ? 'text-white' : 'text-slate-700'}`}>{msg.text}</div>
                      <div className={`text-[10px] mt-2 opacity-70 text-right ${msg.isMine ? 'text-violet-200' : 'text-slate-400'}`}>{msg.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-5 border-t bg-white">
                <div className="flex gap-3">
                  <input 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Escreva uma mensagem..."
                    className="flex-1 bg-slate-100 border-0 focus:ring-1 focus:ring-violet-300 rounded-3xl py-4 px-6 placeholder:text-slate-400"
                  />
                  <button 
                    onClick={sendMessage}
                    className="w-14 h-14 bg-violet-600 hover:bg-violet-700 transition-colors text-white rounded-3xl flex items-center justify-center"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
                <div className="text-center text-[10px] text-slate-400 mt-4">Apenas para fins demonstrativos • Respostas automáticas</div>
              </div>
            </div>
          </div>
        );
        
      case 'content':
        return (
          <div className="max-w-4xl">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-semibold">Conteúdo da Semana</h2>
                <p className="text-slate-500">Semana de 13 a 17 de Janeiro</p>
              </div>
              <button onClick={() => showToastMessage('Resumo gerado por IA')} className="px-5 py-3 border border-slate-300 rounded-3xl text-sm flex items-center gap-2 hover:bg-slate-50">
                <span>Gerar resumo com IA</span>
              </button>
            </div>
            
            <div className="space-y-5">
              {[
                {subj: 'Matemática', content: 'Equações do 1º grau e sistemas de equações', color: 'violet'},
                {subj: 'História', content: 'Idade Média e o feudalismo na Europa', color: 'amber'},
                {subj: 'Ciências', content: 'Fotossíntese e cadeia alimentar', color: 'emerald'},
                {subj: 'Português', content: 'Análise sintática e pontuação', color: 'sky'},
              ].map((item, i) => (
                <div key={i} className="bg-white border border-slate-200 p-8 rounded-3xl flex gap-8 items-start group">
                  <div className={`w-16 h-16 rounded-2xl flex-shrink-0 bg-gradient-to-br from-${item.color}-400 to-${item.color}-600 text-white flex items-center justify-center text-4xl`}>📖</div>
                  
                  <div className="flex-1 pt-1">
                    <div className="uppercase tracking-[1px] text-xs text-slate-400 font-medium">{item.subj}</div>
                    <div className="text-2xl font-medium text-slate-800 mt-2 leading-tight">{item.content}</div>
                    
                    <div className="h-px bg-slate-100 my-7"></div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div className="px-4 py-1 bg-slate-100 rounded-3xl text-slate-500">4 aulas</div>
                        <div className="px-4 py-1 bg-emerald-50 text-emerald-700 rounded-3xl">2 atividades</div>
                      </div>
                      <button className="flex items-center gap-2 text-slate-400 group-hover:text-violet-500 transition-colors">
                        Ver materiais <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 'reports':
        return (
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold mb-8">Relatórios Pedagógicos</h2>
            
            <div className="space-y-4">
              {[
                { student: 'Pedro Mendes', note: 'Excelente desempenho em matemática', date: '12 Jan', grade: 'Excelente' },
                { student: 'Julia Santos', note: 'Muito participativa nas aulas de ciências', date: '11 Jan', grade: 'Bom' },
                { student: 'Enzo Costa', note: 'Precisa melhorar a atenção em sala', date: '10 Jan', grade: 'Regular' },
              ].map((report, index) => (
                <div key={index} className="bg-white p-6 rounded-3xl border border-slate-200 flex justify-between items-center">
                  <div className="flex gap-5">
                    <div className="text-4xl">📘</div>
                    <div>
                      <div className="font-semibold text-lg">{report.student}</div>
                      <div className="text-slate-600 mt-1 text-[15px]">{report.note}</div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`inline-block px-5 py-1 text-xs font-medium rounded-3xl ${report.grade === 'Excelente' ? 'bg-emerald-100 text-emerald-700' : report.grade === 'Bom' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-600'}`}>
                      {report.grade}
                    </div>
                    <div className="text-xs text-slate-400 mt-6">{report.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 'admin':
        return (
          <div>
            <h2 className="text-3xl font-semibold mb-8 tracking-tight">Painel Administrativo</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-200">
                <div className="uppercase text-xs font-semibold tracking-widest text-slate-400">Gestão</div>
                <div className="text-4xl font-semibold text-slate-900 mt-4">Turmas • 8</div>
                <div className="mt-8 text-sm space-y-6">
                  <div className="flex justify-between border-b pb-4">
                    <div>6º Ano A</div>
                    <div className="text-emerald-500">24 alunos</div>
                  </div>
                  <div className="flex justify-between border-b pb-4">
                    <div>7º Ano B</div>
                    <div className="text-emerald-500">21 alunos</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-3xl border border-slate-200 flex flex-col">
                <div>
                  <div className="uppercase text-xs font-semibold tracking-widest text-slate-400">Professores</div>
                  <div className="text-4xl font-semibold text-slate-900 mt-4">14</div>
                </div>
                <div className="mt-auto pt-12">
                  <button onClick={() => showToastMessage('Usuário adicionado com sucesso')} className="w-full py-4 border border-dashed border-slate-300 rounded-3xl text-slate-400 hover:text-slate-600 transition-colors">+ Adicionar Professor</button>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-8 bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white rounded-3xl">
              <div className="max-w-xs">
                <div className="uppercase text-xs opacity-70">FINANCEIRO</div>
                <div className="text-6xl font-semibold mt-6">R$ 12.4k</div>
                <div className="text-sm opacity-75 mt-1">recebido este mês</div>
                
                <div className="mt-12 text-xs opacity-60">3 pagamentos pendentes</div>
              </div>
            </div>
          </div>
        );
        
      default:
        return <div>View not found</div>;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-white border-r border-slate-100 transition-all duration-300 flex flex-col`}>
        <div className="px-7 pt-8 pb-6 flex items-center gap-3 border-b">
          <div className="h-9 w-9 bg-gradient-to-br from-violet-600 to-fuchsia-500 rounded-2xl flex items-center justify-center text-white shadow-inner">
            <span className="text-2xl leading-none mt-px">V</span>
          </div>
          {sidebarOpen && <div className="font-semibold text-2xl text-slate-900 tracking-[-1px]">Violet</div>}
        </div>
        
        <div className="px-3 pt-8">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <div 
                key={item.id}
                onClick={() => setCurrentView(item.id as any)}
                className={`group flex items-center gap-3.5 px-5 py-[17px] mb-1.5 rounded-3xl cursor-pointer transition-all ${isActive ? 'bg-violet-600 text-white shadow-md shadow-violet-500/30' : 'hover:bg-slate-100 text-slate-700'}`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-violet-500'}`} />
                {sidebarOpen && <span className={`font-medium text-[15px] ${isActive ? '' : ''}`}>{item.label}</span>}
              </div>
            );
          })}
        </div>
        
        <div className="mt-auto px-5 py-8 border-t">
          <div onClick={() => setSidebarOpen(!sidebarOpen)} className="cursor-pointer flex items-center gap-3 px-3 py-3 hover:bg-slate-100 rounded-3xl text-slate-400 text-sm">
            <Settings className="h-4 w-4" />
            {sidebarOpen && <span>Configurações</span>}
          </div>
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-slate-100">
        {/* Top Header */}
        <div className="h-16 bg-white border-b flex items-center px-8 justify-between flex-shrink-0">
          <div className="flex items-center gap-6">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-slate-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
              </svg>
            </button>
            
            <div className="font-medium text-slate-400 text-sm">COLÉGIO VIOLET • {currentUser.school}</div>
          </div>
          
          <div className="flex items-center gap-8">
            {/* Notifications */}
            <div className="relative cursor-pointer group" onClick={() => {
              setNotifications(notifications.map(n => ({...n, read: true})));
              showToastMessage('Todas notificações marcadas como lidas');
            }}>
              <Bell className="h-5 w-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
              {notifications.filter(n => !n.read).length > 0 && (
                <div className="absolute -top-1 -right-1 h-4 w-4 bg-rose-500 text-[10px] text-white rounded-full flex items-center justify-center font-medium">3</div>
              )}
            </div>
            
            {/* User info */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => {
              const nextIndex = (mockUsers.findIndex(u => u.id === currentUser.id) + 1) % mockUsers.length;
              setCurrentUser(mockUsers[nextIndex]);
              setCurrentView('dashboard');
              showToastMessage(`Alternado para ${mockUsers[nextIndex].name}`);
            }}>
              <div className="text-right">
                <div className="font-semibold text-sm text-slate-800">{currentUser.name}</div>
                <div className="text-[10px] text-emerald-500 -mt-px capitalize">{currentUser.role}</div>
              </div>
              <div className="w-9 h-9 bg-white border border-slate-200 text-2xl rounded-2xl flex items-center justify-center shadow-inner">
                {currentUser.avatar}
              </div>
            </div>
          </div>
        </div>
        
        {/* Scrollable Main Content */}
        <div className="flex-1 overflow-auto p-10">
          {renderContent()}
        </div>
      </div>
      
      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-slate-800 border border-slate-700 text-white text-sm px-5 py-3.5 rounded-3xl shadow-2xl flex items-center gap-3 z-50">
          <CheckCircle className="h-4 w-4 text-emerald-400" />
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export { App };
