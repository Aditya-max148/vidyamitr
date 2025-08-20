"use client"
import Loder from '@/app/create-course/_components/Loder';
import React, { useState } from 'react'
import Markdown from 'react-markdown';
import YouTube from 'react-youtube'
 

const opts = {
    height: '390',
    width: '640',
    playerVars: {
        autoplay: 0,
    },
};

function ChapterContent({ chapter, content }) {
    const [loading, setLoading] = useState(true);

    const handleVideoReady = () => {
        setLoading(false); // hide loader once video loads
    };

    return (
        <div className='p-10'>
            <h2 className='font-medium text-2xl'>{chapter?.chapter_name}</h2>
            <p className='text-gray-500'>{chapter?.about}</p>

            {/* Loader */}
            <Loder loading={loading} />

            {/* Video */}
            <div className='flex justify-center my-6'>
                <YouTube videoId={content?.videoId} opts={opts} onReady={handleVideoReady} />
            </div>

            {/* Content */}
            <div>
                {content?.content?.map((item, index) => (
                    <div key={index} className='p-5 bg-sky-50 mb-3 rounded-lg '>
                        <h2 className='font-medium text-lg'>{item.title}</h2>
                        <Markdown>{item?.description}</Markdown>
                        {item?.code_example?.code && (
                            <div className='p-4 bg-black text-white rounded-md mt-3'>
                                <pre>
                                    <code>{item?.code_example?.code}</code>
                                </pre>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ChapterContent
