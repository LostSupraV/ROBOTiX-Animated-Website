import React from 'react'
import data2 from '../data/data2'
import Tile from './Tile'
import Contact_tile from './Contact_tile'
import AnimatedTitle from './AnimatedTitle'
import { useNavStore } from './data'
import contact_data from '../data/contact_data'

const Contact = () => {
    const {_, setVal} = useNavStore();
    return (
        <div onMouseEnter={()=>{setVal(17)}} onMouseLeave={()=>{setVal(0)}}>
            <div>
                {/* <h1 className='text-violet-200 text-center special-font mt-20 feature-heading'>Get In Touch</h1> */}
                <AnimatedTitle style="feature-heading mt-20" color="text-violet-200" content="Get In Touch"/>
                <p className='text-violet-200 text-center text-xl font-general'>Ready to join our community of innovators or collaborate on <b>groundbreaking projects</b>?</p>
            </div>
            <div className='grid grid-cols-3 place-items-center mx-10 mt-10'>
                {data2.map(({ data, about }, idx) => (
                    <Tile content={about} data={data} />
                ))}
            </div>
            <div className='mx-20 mt-20'>
                <div className="grid grid-cols-2">
                    <div>
                        <div className='flex gap-4 font-circular-web items-center'>
                            <div className='w-2 h-9 bg-violet-200 rounded-4xl' />
                            <h1 className='text-3xl text-violet-200'>Connect With Us</h1>
                        </div>
                        <div className='mt-10 flex flex-col gap-8'>
                            {
                                contact_data.map(({title, about, element, svg}, idx)=> (
                                    <Contact_tile title={title} about={about} element={element} svg={svg}/>
                                ))
                            }
                        </div>
                    </div>
                    <div>
                            <div className="bg-violet-50/5 border border-violet-200/20 rounded-3xl p-8 backdrop-blur-sm">
        <h2 className="text-3xl text-violet-200 font-circular-web mb-6">
            Send a Message
        </h2>

        <form className="flex flex-col gap-6">
            <div>
                <label className="block text-violet-200 mb-2 font-general">
                    Full Name
                </label>
                <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-violet-50/10 border border-violet-200/20 text-violet-100 placeholder-violet-300/50 outline-none focus:border-violet-200 transition-all duration-300"
                />
            </div>

            <div>
                <label className="block text-violet-200 mb-2 font-general">
                    Email Address
                </label>
                <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-violet-50/10 border border-violet-200/20 text-violet-100 placeholder-violet-300/50 outline-none focus:border-violet-200 transition-all duration-300"
                />
            </div>

            <div>
                <label className="block text-violet-200 mb-2 font-general">
                    Message
                </label>
                <textarea
                    rows="5"
                    placeholder="Tell us about your idea..."
                    className="w-full px-4 py-3 rounded-xl bg-violet-50/10 border border-violet-200/20 text-violet-100 placeholder-violet-300/50 outline-none focus:border-violet-200 resize-none transition-all duration-300"
                />
            </div>

            <button
                type="submit"
                className="bg-violet-200 text-black font-circular-web py-3 rounded-xl hover:scale-105 transition-all duration-300 cursor-pointer"
            >
                Send Message
            </button>
        </form>
    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
