import React, { FC } from 'react'
import BlogItem from './BlogItem'

interface IBlogListProp {
    data: Array<{
        title: string,
        bgImage: string,
        desc: string,
        category?: string
    }>
}
const BlogList:FC<IBlogListProp> = ({ data }) => {
    return (
        <>
            <div className="grid xl:grid-cols-[31%_31%_31%] lg:grid-cols-[48%_48%] md:grid-cols-1 justify-between gap-y-[3rem]">

                {
                    data && data.length > 0 &&
                    data.map((blog, index:number) => (
                        <BlogItem key={blog.title + index} title={blog.title} bgImage={blog.bgImage} desc={blog.desc} />
                    ))
                }


            </div>
        </>
    )
}

export default BlogList
