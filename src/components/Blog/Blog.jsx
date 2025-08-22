import React from 'react';
import { CiBookmark } from 'react-icons/ci';
import { FaBook } from 'react-icons/fa';

const Blog = ({ blog, handleBookMark, handleMarkAsRead }) => {
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={blog.cover}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <div className="author flex justify-between items-center">
                        <img src={blog.author_img} alt="" className='w-16 rounded-full' />
                        <h3 className='text-2xl font-semibold'>{blog.author}</h3>
                        <CiBookmark
                            size={25}
                            className='cursor-pointer hover:text-orange-500'
                            onClick={() => handleBookMark(blog)}
                        />
                    </div>
                    <h2 className="card-title">{blog.title}</h2>
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <div className="flex justify-between items-center gap-3">
                        {
                            blog.hashtags.map((hash, index) => <p
                                key={index}
                                className='bg-gray-100 rounded-2xl'>{hash}</p>)
                        }
                    </div>
                    <div className="card-actions justify-end">
                        <button
                            className="btn btn-primary"
                            onClick={() => handleMarkAsRead(blog.reading_time, blog.id)}

                        >Mark as Read</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;