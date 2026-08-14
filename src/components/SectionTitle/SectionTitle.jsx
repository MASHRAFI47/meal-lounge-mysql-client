import './sectiontitle.css'
import PropTypes from 'prop-types';

const SectionTitle = ({ title, desc, subtitle }) => {
    return (
        <div className="">
            <h4 className='uppercase text-[0.75rem] leading-none tracking-widest text-[#b58c36]'>{subtitle}</h4>
            <h1 className="mt-5 text-2xl font-semibold">{title}</h1>
            <p className='my-4 text-[1rem]'>{desc}</p>
        </div>
    )
}


SectionTitle.propTypes = {
    title: PropTypes.string,
    desc: PropTypes.string,
}


export default SectionTitle