import TitleText from '@/components/Animations/TitleText'
import Icon from '@/components/partials/icons/Icon'
import React, { FC } from 'react'

interface IStrategiesProps {
    title: string;
    desc: string;
    iconName: string;
}

const Strategies:FC<IStrategiesProps> = ({title, desc, iconName}) => {
    return (
        <>
            <div className="flex gap-3 flex-col md:items-start items-center md:text-left text-center">
                <div className={`flex items-center justify-center h-[3.438rem] w-[3.438rem] rounded-md bg-[#D66EF3] mb-4`}>
                    <Icon type="polio" name={iconName} className='text-black' size={28} />
                </div>
                <TitleText
                    text={title}
                    fontWeight="hostgro-bold" size='text-[1.25rem]'
                />

                <p className="font-interregular text-base text-color-white">{desc}</p>

            </div>
        </>
    )
}

export default Strategies