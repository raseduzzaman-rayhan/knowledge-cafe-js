import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';

const Blogs = ({ handleBookMark, handleMarkAsRead }) => {
    const [blogs, setBlogs] = useState([]);

    // useEffect : 
    useEffect(() => {
        fetch('./blogs.json')
            .then(res => res.json())
            .then(data => setBlogs(data))
    }, [])


    return (
        <div>
            <p className='text-3xl font-semibold'>Total Blogs : {blogs.length}</p>
            <div className="grid grid-cols-2 p-3 gap-3">
                {
                    blogs.map(blog => <Blog
                        key={blog.id}
                        blog={blog}
                        handleMarkAsRead={handleMarkAsRead}
                        handleBookMark={handleBookMark}>
                    </Blog>)
                }
            </div>
        </div>
    );
};

export default Blogs;