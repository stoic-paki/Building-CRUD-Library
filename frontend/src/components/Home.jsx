import React, { useState } from 'react'

const Home = () => {

    const [bookForm, setBookForm] = useState({
        "BookName":"",
        "BookTitle":"",
        "Author":"",
        "SellingPrice":"",
        "PublishDate":""
    })

const handleFormChange = (e) => {
  const { name, value } = e.target

  setBookForm((prevForm) => ({
    ...prevForm,
    [name]: value,
  }))

  console.log(name, value) // ← this is always current, comes from the event not state
}

    return (
        <div className='min-h-[calc(100vh-60px)] bg-gray-950 px-10 py-10 text-white'>

            {/* Form Container */}
            <div className='rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md'>

                <h2 className='mb-8 text-3xl font-bold'>
                    Add New <span className='text-cyan-400'>Book</span>
                </h2>

                <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5'>

                    {/* Book Name */}
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='bookName' className='text-sm font-medium text-gray-300'>
                            Book Name
                        </label>
                        <input
                            type='text'
                            id='bookName'
                            placeholder='Book name'
                            className='rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30'
                            name='BookName'
                            value={bookForm.BookName}
                            onChange={handleFormChange}
                        />
                    </div>

                    {/* Book Title */}
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='bookTitle' className='text-sm font-medium text-gray-300'>
                            Book Title
                        </label>
                        <input
                            type='text'
                            id='bookTitle'
                            placeholder='Book title'
                            name='BookTitle'
                            value={bookForm.BookTitle}
                            onChange={handleFormChange}
                            className='rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30'
                        />
                    </div>

                    {/* Author */}
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='author' className='text-sm font-medium text-gray-300'>
                            Author
                        </label>
                        <input
                            type='text'
                            id='author'
                            placeholder='Author name'
                            name='Author'
                            value={bookForm.Author}
                            onChange={handleFormChange}
                            className='rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30'
                        />
                    </div>

                    {/* Selling Price */}
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='sellingPrice' className='text-sm font-medium text-gray-300'>
                            Selling Price
                        </label>
                        <input
                            type='text'
                            id='sellingPrice'
                            name='SellingPrice'
                            value={bookForm.SellingPrice}
                            onChange={handleFormChange}
                            placeholder='Selling price'
                            className='rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30'
                        />
                    </div>

                    {/* Publish Date */}
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='publishDate' className='text-sm font-medium text-gray-300'>
                            Publish Date
                        </label>
                        <input
                            type='date'
                            id='publishDate'
                            name='PublishDate'
                            value={bookForm.PublishDate}
                            onChange={handleFormChange}
                            className='rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30'
                        />
                    </div>
                </div>

                {/* Button */}
                <button className='mt-8 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-gray-900 transition hover:scale-105 hover:bg-cyan-300'>
                    Add Book
                </button>
            </div>

            <div className='w-full mt-10'>
                <div className='w-full'>
                    {/* Table Section */}
                    <div className='mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md'>

                        {/* Table Header */}
                        <div className='flex items-center justify-between border-b border-white/10 px-6 py-5'>
                            <h2 className='text-2xl font-bold'>
                                Book <span className='text-cyan-400'>Collection</span>
                            </h2>

                            <input
                                type='text'
                                placeholder='Search books...'
                                className='rounded-xl border border-white/10 bg-gray-900 px-4 py-2 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30'
                            />
                        </div>

                        {/* Table */}
                        <div className='overflow-x-auto'>
                            <table className='w-full text-left text-sm text-gray-300'>

                                <thead className='bg-white/5 text-xs uppercase tracking-wider text-gray-400'>
                                    <tr>
                                        <th className='px-6 py-4'>Book Name</th>
                                        <th className='px-6 py-4'>Book Title</th>
                                        <th className='px-6 py-4'>Author</th>
                                        <th className='px-6 py-4'>Selling Price</th>
                                        <th className='px-6 py-4'>Publish Date</th>
                                        <th className='px-6 py-4 text-center'>Actions</th>
                                    </tr>
                                </thead>

                                <tbody className='divide-y divide-white/10'>

                                    {/* Example Row */}
                                    <tr className='transition hover:bg-white/5'>
                                        <td className='px-6 py-4 font-medium text-white'>
                                            Atomic Habits
                                        </td>

                                        <td className='px-6 py-4'>
                                            Build Better Habits
                                        </td>

                                        <td className='px-6 py-4'>
                                            James Clear
                                        </td>

                                        <td className='px-6 py-4 text-cyan-400'>
                                            $20
                                        </td>

                                        <td className='px-6 py-4'>
                                            2018-10-16
                                        </td>

                                        <td className='px-6 py-4'>
                                            <div className='flex items-center justify-center gap-3'>

                                                <button className='rounded-lg bg-yellow-400 px-4 py-2 text-xs font-semibold text-gray-900 transition hover:scale-105 hover:bg-yellow-300'>
                                                    Edit
                                                </button>

                                                <button className='rounded-lg bg-red-500 px-4 py-2 text-xs font-semibold text-white transition hover:scale-105 hover:bg-red-400'>
                                                    Delete
                                                </button>

                                            </div>
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>

            </div>



        </div>
    )
};

export default Home