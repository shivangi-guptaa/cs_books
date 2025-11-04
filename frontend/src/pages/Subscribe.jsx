import React from 'react'
import API from '../api'

export default function Subscribe(){
  const doSub = async (planId) => {
    try{
      await API.post('/subs/create', { subscription_id: planId })
      alert('Subscribed (mock).')
    }catch(err){ alert('Error') }
  }
  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
      <div className="card text-center">
        <h4 className="text-xl font-semibold">Basic</h4>
        <p className="mt-2 text-3xl font-bold">₹99</p>
        <p className="text-sm text-gray-600 mt-2">30 days access</p>
        <button onClick={()=>doSub(1)} className="mt-4 w-full bg-primary text-white py-2 rounded-lg">Choose</button>
      </div>
      <div className="card text-center border-2 border-accent">
        <h4 className="text-xl font-semibold">Premium</h4>
        <p className="mt-2 text-3xl font-bold">₹199</p>
        <p className="text-sm text-gray-600 mt-2">90 days access</p>
        <button onClick={()=>doSub(2)} className="mt-4 w-full bg-accent text-white py-2 rounded-lg">Choose</button>
      </div>
      <div className="card text-center">
        <h4 className="text-xl font-semibold">Student</h4>
        <p className="mt-2 text-3xl font-bold">₹49</p>
        <p className="text-sm text-gray-600 mt-2">14 days trial</p>
        <button onClick={()=>doSub(3)} className="mt-4 w-full border py-2 rounded-lg">Choose</button>
      </div>
    </div>
  )
}
