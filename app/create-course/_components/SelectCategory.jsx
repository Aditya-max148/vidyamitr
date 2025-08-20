import { UserInputContext } from '@/app/_context/UserInputContext'
import CategoryList from '@/app/_shared/CategoryList'
import Image from 'next/image'
import React, { useContext } from 'react'

function SelectCategory() {
  const {userCourseInput,setUserCourseInput} =useContext(UserInputContext)

  const handleCategoryChange=(category)=>{
    setUserCourseInput(prev=>({
      ...prev,
      category:category
    }))
  }

  return (
    <div className='px-10 md:px-20 font-medium'>
      <h2 className='my-5'>Select The Course Category</h2>


      <div className='grid grid-cols-3 gap-10 '>
        {CategoryList.map((item, index) => (
          <div key={index} className={`flex flex-col p-5 border items-center rounded-xl hover:border-purple-500 hover:bg-blue-50 font-medium cursor-pointer ${userCourseInput?.category==item.name&&'border-purple-500 bg-blue-50'}`} 
            onClick={()=>handleCategoryChange(item.name)}
          >
            <Image src={item.icon} alt='image' width={100} height={100} />
            <h2>{item.name}</h2>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SelectCategory