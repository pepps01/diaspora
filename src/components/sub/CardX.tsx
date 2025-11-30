import React from 'react'
import { Card, CardContent, } from '../ui/card'

const CardX=({logo, text}:any)=>{
  return (
    <Card className='w-full p-4'>
        <CardContent className='flex flex-col'>
            <div>{logo}</div>
            <div>{text}</div>
        </CardContent>
    </Card>
  )
}

export default CardX