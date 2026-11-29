import { Activity, CircleCheck, Clock, Share2, TrendingUp } from 'lucide-react';
import React, { useState } from 'react'

const Dashboard = () => {

  const [stats, setStats] = useState({scheduled: 0, published: 0, conectedAccounts: 0});
  const [activities, setActivities] = useState<any[]>([])

  const statsCard = [
    {
      label: 'Scheduled Posts',
      value: stats.scheduled,
      icon: Clock,
      trend: '+2 Today',
    },
     {
      label: 'Published Posts',
      value: stats.published,
      icon: CircleCheck,
      trend: 'All Time',
    },
     {
      label: 'Conncted Accounts',
      value: stats.conectedAccounts,
      icon: Share2,
      trend: 'Active',
    }
  ]

  return (
    <div className='space-y-8'>

      {/* Welcome Bar */}

      <div className=''>
       <h2 className='text-2xl text-slate-900'>
          Hello, Howdy!?
        </h2>
        <p className='text-slate-500 text-sm mt-0.5'>Here's what's happening on your socials today..</p>
      </div>

      {/* Stats Card */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5'>
        {statsCard.map((card) => (
          <div key={card.label} className='bg-white hover:bg-red-50 relative border border-slate-200 rounded-2xl p-5 hover:border-red-200 transition-all'>

            <div className='flex items-center justify-between ,b-4'>

              <div className='text-3xl font-medium tabular-nums text-slate-800'>
                {card.value}
              </div>

              <div className='text-xs absolute right-4 top-4 flex items-center gap-1 text-green-500'>
                <TrendingUp className='size-3' /> {card.trend}
              </div>


            </div>

            <p className='text-sm text-slate-500 mt-1'>
              {card.label}
            </p>


          </div>
        ))}
      </div>

      {/* Activities Feed */}
      <div className='bg-white rounded-2xl border border-slate-200 overflow-hidden'>
        <div className='flex items-center justify-between px-6 py-6 border-b border-slate-100'>
          <h2 className='text-slate-900'>
            Recent Activties 
          </h2>
          <span className='text-sm text-slate-400'>
            {activities.length} Event
          </span>
        </div>

        {activities.length === 0 ? (
          <div className='flex flex-col items-center justify-center py-16 px-6'>
            <div className='size-12 bg-slate-100 rounded-xl flex items-center justify-center mb-3'>
              <Activity className='size-6 text-red-400'/>
            </div>
            <p className='text-slate-500'>No Activity Yet...</p>
            <p className='text-slate-400 text-sm mt-1'>Connect Accunts and schedule posts to see events</p>
          </div>
        ) : (
          <div>

          </div>
        )}

      </div>


    </div>
  )
}

export default Dashboard