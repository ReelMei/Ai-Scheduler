import React, { useEffect, useState } from 'react'
import { dummyAccountsData, PLATFORMS } from '../assets/assets'
import { Plus } from 'lucide-react'
import AccountLists from '../components/AccountLists'
import SocialsPickerModal from '../components/SocialsPickerModal'

const Accounts = () => {

  const [accounts, setAccounts] = useState<any[]>([])
  const [connecting, setConnecting] = useState<string | null>(null)
  const [showSocialPicker, setShowSocialPicker] = useState(false)

  const fetchAccounts = async (isSync = false, platform?: string | null, successMsg?: string) => {
    setAccounts(dummyAccountsData);
    console.log(isSync, platform, successMsg)
  }

  useEffect(() => {
    fetchAccounts()
  },[])

  const handleConnect = async (platformId: string) => {
    setConnecting(platformId)
    setTimeout(() => {
      setConnecting(null)
      setAccounts((prev) => [...prev, dummyAccountsData[0]])
      setShowSocialPicker(false)
    }, 1000)
  }

  const handleDisconnect = async (accountId: string) => {
    setAccounts(accounts.filter((a) => a._id !== accountId))
  }

  const connectedIds = accounts.map((a) => a.platform)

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
      {showSocialPicker && <SocialsPickerModal connectedIds={connectedIds} connecting={connecting} onClose={() => setShowSocialPicker(false)} onConnect={handleConnect}/>}


      {/* Accounts Connnected Lists */}
      <AccountLists accounts={accounts} onDisconnect={handleDisconnect}/>


    </div>
  )
}

export default Accounts