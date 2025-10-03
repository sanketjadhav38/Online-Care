import React from "react";
import "./AboutTeam.css"
const AboutTeam = () => {
    const subtitle = "THIS IS US";
    const title = "Meet the Team";
    const AboutTeamData = [
        {
            img: "/Images/Illustration/DoctorPhoto (1).webp",
            id: "M.N. 5243",
            Name: "Dr. Benjamin Ross",
            detail: "Dr. Benjamin Ross is a preventive cardiologist dedicated to helping patients manage and reduce th...",
            Spl: "Cardiology",
            emailID: "benjamin@health-online.com"
        },
        {
            img: "/Images/Illustration/DoctorPhoto (6).webp",
            id: "M.N. 2348",
            Name: "Dr. Jackson Lee",
            detail: "Dr. Jackson Lee is a pediatrician with a passion for preventive care. He provides comprehensive w...",
            Spl: "Pediatrics",
            emailID: "jackson@health-online.com"
        },
        {
            img: "/Images/Illustration/DoctorPhoto (2).webp",
            id: "M.N. 9714",
            Name: "Dr. Mia Turner",
            detail: "Dr. Mia Turner is a psychiatrist specializing in trauma recovery and integrative mental health th...",
            Spl: "Physiotherapist",
            emailID: "mia@health-online.com"
        },
        {
            img: "/Images/Illustration/DoctorPhoto (3).webp",
            id: "M.N. 4333",
            Name: "Dr. Sophia Adams",
            detail: "Dr. Sophia Adams has spent her career providing personalized care to patients diagnosed with canc...",
            Spl: "Oncology",
            emailID: "sophia@health-online.com"
        },
        {
            img: "/Images/Illustration/DoctorPhoto (4).webp",
            id: "M.N. 8552",
            Name: "Dr. Noah Sullivan",
            detail: "Dr. Noah Sullivan has built a distinguished career in dermatology, treating both common and rare ...",
            Spl: "Dermatology",
            emailID: "noah@health-online.com"
        },
        {
            img: "/Images/Illustration/DoctorPhoto (5).webp",
            id: "M.N. 2943",
            Name: "Dr. Laura Mitchell",
            detail: "Dr. Laura Mitchell is a neurologist dedicated to diagnosing and treating complex neurological cond...",
            Spl: "Neurology",
            emailID: "laura@health-online.com"
        },
        {
            img: "/Images/Illustration/DoctorPhoto (7).webp",
            id: "M.N. 2348",
            Name: "Dr. Jackson Lee",
            detail: "Dr. Jackson Lee is a pediatrician with a passion for preventive care. He provides comprehensive w...",
            Spl: "Pediatrics",
            emailID: "jackson@health-online.com"
        },
        {
            img: "/Images/Illustration/DoctorPhoto (8).webp",
            id: "M.N. 4333",
            Name: "Dr. Sophia Adams",
            detail: "Dr. Sophia Adams has spent her career providing personalized care to patients diagnosed with canc...",
            Spl: "Oncology",
            emailID: "sophia@health-online.com"
        },
        {
            img: "/Images/Illustration/DoctorPhoto (9).webp",
            id: "M.N. 2348",
            Name: "Dr. Jackson Lee",
            detail: "Dr. Jackson Lee is a pediatrician with a passion for preventive care. He provides comprehensive w...",
            Spl: "Pediatrics",
            emailID: "jackson@health-online.com"
        },
    ]
    return (
        <section className="container">
            <div className="row">
                <div className="col-12 text-center pb-5">
                    <span className="subtitle">{subtitle}</span>
                    <h1 className="AboutTeamTitle">{title}</h1>
                </div>
                <div className="col-12">
                    <div className="conatiner">
                        <div className="row">
                            {AboutTeamData.map((item, index) => (
                                <div key={index} className="col-12 col-md-6 col-lg-4 AboutTeam-card">
                                    <img className="img-fluid doctorImg" src={item.img} alt="" />
                                    <div className="name-div">
                                        <span>{item.id}</span>
                                        <p className="Name">{item.Name}</p>
                                    </div>
                                    <div>
                                        <p className="detail">{item.detail}</p>
                                    </div>
                                    <div className="Spl">
                                        <p>{item.Spl}</p>
                                    </div>
                                    <div className="emailID">
                                        <a href="">{item.emailID}</a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutTeam;