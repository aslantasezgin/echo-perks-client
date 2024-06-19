import MainContentTitle from '@/components/global/mainContent/MainContentTitle'
import OrderList from '@/components/orders/OrderList'

import React from 'react'

const Orders = () => {
  return (
    <>
    <MainContentTitle title={"Orders"}/>
    <OrderList/>
    </>
  )
}

export default Orders
