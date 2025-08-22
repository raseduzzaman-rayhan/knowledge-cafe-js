
import { useState } from 'react'
import './App.css'
import Blogs from './components/Blogs/Blogs'
import Navbar from './components/Navbar/Navbar'

function App() {

  const [bookmarked, setBookmarked] = useState([]);
  const [readingTime, setReadingTime] = useState(0)

  const handleBookMark = (blog) => {
    setBookmarked([...bookmarked, blog])
  }

  const handleMarkAsRead = (time, id) => {
    const newTime = readingTime + time;
    setReadingTime(newTime);
    handleRemoveFromBookMark(id);
  };

  const handleRemoveFromBookMark = (id) => {
    const remainingBookMark = bookmarked.filter((mark) => mark.id !== id);
    console.log(remainingBookMark);
    setBookmarked(remainingBookMark);
  }

  return (
    <>
      <Navbar></Navbar>

      <div className="flex text-center">
        <div className="w-[70%]">
          <Blogs
            handleMarkAsRead={handleMarkAsRead}
            handleBookMark={handleBookMark}></Blogs>
        </div>
        <div className="w-[30%]">
          <h1>Reading Time : {readingTime}</h1>
          <p>BookMark Count : {bookmarked.length}</p>

          {
            bookmarked.map(marked => <div key={marked.id} className="p-3 bg-green-300 rounded-xl m-2">
              <p>{marked.title}</p>
            </div>)
          }

        </div>
      </div>
    </>
  )
}

export default App
