import React, { useEffect, useState } from 'react'
import  { dummyPostsData, PLATFORMS } from '../assets/assets'

const Scheduler = () => {

  const [posts, setPosts] = useState<any[]>([]);
  const [content, setContent] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    setPosts(dummyPostsData)
  }

  const scheduled = posts.filter((p) => p.status === 'scheduled')
  const published = posts.filter((p) => p.status === 'published')

  const togglePlatform = (id: string) => setSelectedPlatforms((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]) ) 

  useEffect(() => {
  (async () => await fetchPosts()) ();
  const interval = setInterval( async () => await fetchPosts(), 1000)
  return ()=> clearInterval(interval)
  },[])

  return (
    <div className='flex flex-col gap-6 h-full lg:flex-row'>
      {/* Compose Panel */}
      <div className='w-full lg:w-115 sghrink-0'>
        <div className='bg-white rounded-2xl border brder-slate-200 p-6'>
          <div className='flex items-center gap-2 mb-6'>
            <h2 className='text-lg text-slate-700'>Compose Posts</h2>
          </div>

          <form className='space-y-5'>
            {/* Social Medias */}

            <div className=''>
              <label className='block text-xs uppercase mb-3 text-slate-500'>Social Media</label>
              <div className='flex flex-wrap gap-3'>
                {PLATFORMS.map((p) => {
                  const active = selectedPlatforms.includes(p.id);
                  return (
                    <button onClick={() => togglePlatform(p.id)} key={p.id} type='button' className={`flex items-center gap-1.5 rounded-md border transition-all duration-150 ${active ? 'bg-red-50 border-red-300 text-red-500 scale-103' : 'border-emerald-200 text-emerald-500 hover:border-green-300'}`}>
                      <p.icon className='size-4.5'/>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Body */}
            {/* Media Upload  */}
            {/* Date & Time */}
            {/* Submit */}
          </form>

        </div>
      </div>
      
    </div>
  )
}

export default Scheduler