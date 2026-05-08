import TitleText from '@/components/Animations/TitleText';
import Icon from '@/components/partials/icons/Icon';
import Divider from '@/components/ui/Divider';
import { AnimatePresence, motion } from 'framer-motion';
import React, { FC, useState } from 'react'

interface IFaqItem {
    question: string;
    answer: string;
}

const FaqItem: FC<IFaqItem> = ({ question, answer }) => {

    const [show, setShow] = useState<boolean>(false);

    const toggleShow = (e: any) => {
        if (e) { e.preventDefault() }
        setShow(!show)
    }


    return (
        <>

            <div className="flex flex-col">
                <div className="flex justify-between items-center mb-4 cursor-pointer" onClick={toggleShow}>
                    <TitleText text={question} fontWeight='intersemibold' size='text-base md:text-[1.25rem]' />
                    <motion.div
                        animate={{ rotate: show ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Icon type="feather" name="chevron-down" size={24} />
                    </motion.div>
                </div>
                <AnimatePresence initial={false}>
                    {show && (
                        <motion.div
                            key="content"
                            initial="collapsed"
                            animate="open"
                            exit="collapsed"
                            variants={{ open: { opacity: 1, height: "auto" }, collapsed: { opacity: 0, height: 0 } }}
                            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                            className="overflow-hidden">
                            <p className={`font-inter text-[#CAD1EE] text-base`}>{answer}</p>
                        </motion.div>)}
                </AnimatePresence>

            </div>

            <Divider show={true} bg='bg-[#151F53]' padding={{ enable: true, top: 'pt-[2.5rem]', bottom: 'pb-[2.5rem]' }} />

        </>
    )
}

export default FaqItem