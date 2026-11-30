import React, { useState } from 'react'
import { PLATFORMS } from '../assets/assets'
import { Plus } from 'lucide-react'

const Accounts = () => {

  const [accounts, setAccounts] = useState<any[]>([])
  const [connecting, setConnecting] = useState<string | null>(null)
  const [showSocialPicker, setShowSocialPicker] = useState(false)
  return (
    <div className='space-y-8 max-w-4xl'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm'>
        <div className=''>
          <h2 className='text-xl text-slate-900'>Connected Accounts</h2>
          <p className='text-sm text-slate-400 mt-0.5'>{accounts.length} of {PLATFORMS.length} socials connected</p>
        </div>
        <button onClick={() => setShowSocialPicker(true)} className='flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-700 text-white rounded-full font-medium transition-all w-full sm:w-auto justify-center'>
          <Plus className='size-4' /> Connect Account
        </button>
      </div>


      {/* Social Media Picker Modal */}


      {/* Accounts Connnected Lists */}


    </div>
  )
}

export default Accounts