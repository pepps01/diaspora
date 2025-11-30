import React from 'react'
import { Button } from './ui/button'
import CardX from './sub/CardX'


function Disappoint() {
  return (
    <div>
        <div>
            <div>Fast Payout</div>
            <div>We make sending money internationally easier and faster than ever. Send App enables you to transfer money instantly! Transfer cash to recipients in most countries for lightning-fast access to the funds. There are no long waiting periods or extra steps.</div>
            <Button className='bg-green-400'>How we keep your money safe</Button>
        </div>
        <div className='flex justify-between'>
            {/* <CardX logo={} text={}/>
            <CardX/>
            <CardX/> */}
        </div>
    </div>
  )
}

export default Disappoint