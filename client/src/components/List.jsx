import React from 'react'
import { CiTrash } from 'react-icons/ci'
import { FiEdit2 } from 'react-icons/fi'

export default function List({listTxt = "It is a demo text for list"}) {
  return (
<li className="w-full px-4 py-2 border-b border-gray-200 rounded-t-lg dark:border-gray-600 flex items-center  ">
    <p className="flex-1">{listTxt}</p>

    <div className="flex items-center gap-2">
      <button type="button" className="cursor-pointer p-1"><FiEdit2/></button>
      <button type="button" className="cursor-pointer p-1 text-lg"><CiTrash/></button>
    </div>
  </li>
  )
}
