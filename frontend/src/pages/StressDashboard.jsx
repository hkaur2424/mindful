import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useQuery, gql } from '@apollo/client';

const GET_USER_PROGRESS = gql`
  query GetUserProgress($userId: ID!) {
    getUserProgress(userId: $userId) {
      id
      moduleType
      initialScore
      finalScore
      createdAt
    }
  }
`;

export default function StressDashboard() {
  const navigate = useNavigate();

  const { data } = useQuery(GET_USER_PROGRESS, {
    variables: { userId: "60d5ecb8b392d733c8b12345" },
    fetchPolicy: 'network-only'
  });

  let chartData = [];
  if (data?.getUserProgress && data.getUserProgress.length > 0) {
    chartData = data.getUserProgress.map((p, index) => {
      const date = new Date(Number(p.createdAt));
      const isDateValid = !isNaN(date.getTime());
      
      return {
        name: isDateValid ? date.toLocaleDateString(undefined, { weekday: 'short' }) : `S${index + 1}`,
        before: p.initialScore,
        after: p.finalScore
      }
    });
  } else {
    // Mock data fallback if no real data
    chartData = [
      { name: 'Mon', before: 9, after: 6 },
      { name: 'Tue', before: 8, after: 5 },
      { name: 'Wed', before: 9, after: 5 },
      { name: 'Thu', before: 7, after: 4 },
      { name: 'Fri', before: 8, after: 5 },
      { name: 'Sat', before: 6, after: 3 },
      { name: 'Sun', before: 7, after: 4 },
    ];
  }


  const modules = [
    {
      id: 'timeblocking',
      title: 'Time Blocking',
      description: 'Organize your schedule to reduce overwhelm and regain control.',
      icon: '⏳',
      route: '/modules/stress/timeblocking',
      status: 'Start'
    },
    {
      id: 'pmr',
      title: 'Muscle Relaxation',
      description: 'Release physical tension caused by chronic stress.',
      icon: '🧘',
      route: '/modules/stress/pmr',
      status: 'Start'
    },
    {
      id: 'burnout',
      title: 'Burnout Check-In',
      description: 'Assess your energy levels and set boundaries.',
      icon: '🔋',
      route: '/modules/stress/burnout',
      status: 'Start'
    },
    {
      id: 'decompression',
      title: 'Decompression Zone',
      description: 'A 5-minute guided audio to shift from work-mode to rest-mode.',
      icon: '🎧',
      route: '/modules/stress/decompression',
      status: 'Start'
    }
  ];

  return (
    <div className="flex-1 flex flex-col items-center py-12 px-4 w-full max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="w-full mb-10 animate-in fade-in">
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-text-dark mb-4">Stress & Burnout Dashboard</h1>
        <p className="text-xl text-text-light max-w-2xl">
          Welcome back. Choose a module to manage your workload and release accumulated tension.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
        
        {/* Left Column: Modules */}
        <div className="lg:col-span-2 flex flex-col gap-4 animate-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-xl font-bold text-text-dark mb-2">Available Modules</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {modules.map(mod => (
              <div 
                key={mod.id}
                onClick={() => navigate(mod.route)}
                className="bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-secondary/50 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-primary/50 transition-all cursor-pointer flex flex-col"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-2xl flex items-center justify-center">
                    {mod.icon}
                  </div>
                  <h3 className="font-bold text-lg text-text-dark">{mod.title}</h3>
                </div>
                <p className="text-text-light text-sm flex-1 mb-6 leading-relaxed">
                  {mod.description}
                </p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {mod.status}
                  </span>
                  <span className="text-primary group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Progress Chart */}
        <div className="lg:col-span-1 animate-in slide-in-from-right-4 duration-700">
          <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl border border-secondary/50 shadow-sm h-full flex flex-col">
            <h2 className="text-xl font-bold text-text-dark mb-2">Your Progress</h2>
            <p className="text-text-light text-sm mb-8">Stress levels before and after sessions.</p>
            
            <div className="flex-1 min-h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorBefore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d1d5db" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#d1d5db" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8cb38c" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8cb38c" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} domain={[0, 10]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Area type="monotone" dataKey="before" name="Before Session" stroke="#9ca3af" fillOpacity={1} fill="url(#colorBefore)" />
                  <Area type="monotone" dataKey="after" name="After Session" stroke="#8cb38c" fillOpacity={1} fill="url(#colorAfter)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex items-center justify-center gap-6 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <span className="text-xs text-text-light">Before</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-xs text-text-light">After</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
