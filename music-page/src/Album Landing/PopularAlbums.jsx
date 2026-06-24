import { collection, getDocs } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { __DB } from '../backend/firebaseconfig'
import { FaMusic } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import Spinner from '../helper/Spinner';

const PopularAlbums = () => {
    //! now we will fetch the albums from the database
    let [albums,setAlbums]=useState("");
    useEffect(() => {
        const fetchAlbums = async () => {
            try {
                const albumCollection = collection(__DB, "Music_Album")
                const getAlbums = await getDocs(albumCollection)
                
                const albumData = getAlbums.docs.map((album) => ({
                    ...album.data(),
                    songs: album.data()?.songs || []
                }))

                console.log("Album Data:", albumData)
                setAlbums(albumData);
            } catch (error) {
                console.error("Error while fetching data:", error)
            }
        }

        fetchAlbums()
    }, [])
  return (
    <section className='w-[80vw]'>
        <article className='w-full'>
            <header className='w-full p-5  flex items-center gap-3'>
                <span className='text-3xl'><FaMusic/></span>
                <h1 className='text-3xl font-semibold'>Popular Albums</h1>
            </header>
            <main className='w-full flex items-center gap-3'>
              {albums? (<div className='px-6 flex flex-wrap gap-2'>
                {albums.map((album,index)=>{
                    return <NavLink className="flex justify-center items-center" state={album} to={`album-details/${album?.albumTitle}`} key={index}>
                        <div className='w-[200px] h-[370px] bg-black/50 p-4 rounded-lg hover:ring-1 hover:bg-gray-900'>
                            <img src={album?.albumThumbnail} alt={album?.albumTitle} className='w-full h-[290px] object-cover rounded-lg hover:scale-105 transition-all duration-100 ease-linear '/>
                            <div className='flex justify-center items-center rounded-lg'>
                            <h1 className='py-1 mt-2 rounded text-xl font-semibold flex justify-center items-center'>{album?.albumTitle}</h1>
                            </div>
                        </div>
                    </NavLink>
                })}
              </div>) : (<section className='w-[100%] h-[100vh] fixed top-0 left-[7%]'>
                                <Spinner/>
              </section>)}
            </main>
        </article>
    </section>
  )
}

export default PopularAlbums