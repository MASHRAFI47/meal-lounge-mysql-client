import React from 'react';

const team = [
    {
        name: 'Mashrafi Bin Nur',
        id: '242-15-076'
    },
    {
        name: 'Sadia Islam',
        id: '242-15-084'
    },
    {
        name: 'Tanvir Ahmed',
        id: '242-15-435'
    },
    {
        name: 'Smita Biswas',
        id: '242-15-055'
    },
    {
        name: 'Zihad Hasan Joy',
        id: '242-15-314'
    }
];

const Contact = () => {

    const initials = (name) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();
    };

    return (
        <div className="min-h-screen">
            {/* Page Header */}
            <section className="border-b border-[#38321F] py-16 md:py-20">
                <div className="container mx-auto px-5 md:px-8">

                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C89B3C]">
                        -- Contact
                    </p>

                    <h1 className="mt-4 font-serif text-4xl font-medium text-black tracking-tight md:text-5xl">
                        The team behind Meal Lounge
                    </h1>

                    <p className="mt-4 max-w-[520px] text-base leading-relaxed text-neutral-500">
                        This project was built by a group of 5 — names and IDs
                        listed below as required.
                    </p>

                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 md:pb-24">
                <div className="mx-auto max-w-[1240px] px-5 md:px-8">

                    <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">

                        {team.map((member, index) => (
                            <div
                                key={index}
                                className="rounded-[18px] border border-[#38321F]  p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89B3C]"
                            >

                                {/* Avatar */}
                                <div className="mb-[22px] flex h-14 w-14 items-center justify-center rounded-full border border-[#38321F] bg-gradient-to-br from-[#2A251B] to-[#1A1712] font-serif text-xl text-[#C89B3C]">
                                    {initials(member.name)}
                                </div>

                                {/* Name */}
                                <h2 className="font-serif text-[21px] font-medium">
                                    {member.name}
                                </h2>

                                {/* ID */}
                                <div className="mt-2 flex items-baseline gap-2">

                                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#7C7461]">
                                        ID
                                    </span>

                                    <span className="mb-1 h-px flex-1 border-b border-dotted border-[#38321F]"></span>

                                    <span className="whitespace-nowrap font-mono text-sm text-[#C89B3C]">
                                        {member.id}
                                    </span>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

        </div>
    );
};

export default Contact;