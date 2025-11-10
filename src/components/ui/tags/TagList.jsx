const TagList = ({type, gender, age, breed}) => {
    return ( 
         <div className="flex gap-2 mb-6 cursor-default">
          <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">{type}</span>
          <span className="bg-pink-200 text-pink-800 px-3 py-1 rounded-full text-sm">{gender}</span>
          <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm">{age}</span>
          <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm">{breed}</span>
        </div>
     );
}
 
export default TagList;