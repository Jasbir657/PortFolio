import gsap from "gsap"
import { useEffect, useRef } from "react"

const TeckStack = () => {

    const techref = useRef(null)
    const Backref = useRef(null)

    const Technologies = [
        "HTML",
        "CSS",
        "JAVASCRIPT",
        "REACT",
        "REDUX",
        "JWT",
        "IMAGEKIT",
    ]

    const BackendTech = [
        "MONGO DB",
        "MONGOOSE",
        "AUTHENTICATION",
        "AUTHORIZATION",
        "REDIS",
        "GEN AI",
        "REST APIS",
        ""
    ]

    useEffect(()=>{

        const track = techref.current

        const animation = gsap.to(track , {

            xPercent: -50,
            duration : 15,
            ease : "none",
            repeat : -1,
        })

        const back = Backref.current
        
        const animate = gsap.fromTo(back , 
         { xPercent: -50 },
         { xPercent: 0, duration: 15, ease: "none", repeat: -1 } 
            )

        return ()=> {
            animation.kill(),
            animate.kill()
        }
    },[])

  return (

    <section className="justify-between " >
            <h1 className="font-rethink font-bold text-3xl text-gray-600 uppercase ">Technologies i Work with :</h1>
            <div className="grid grid-rows-2 gap-y-5">            
            <div className=" overflow-hidden">
                <div ref={techref} className=" gap-12 flex pt-6">
                    {[...Technologies , ...Technologies].map((tech , index) => (
                         <h2
                       key={index}
                       className="text-4xl font-rethink font-bold text-gray-400 gap-3 "
                       >
                      {tech}
                       </h2>
                    ))}
                </div>
            </div>

            <div className="overflow-hidden ">
                <div ref={Backref} className="flex w-max gap-7">
                    {[...BackendTech , ...BackendTech].map((backup , index) => (
                        <h2 key={index} className="text-4xl font-rethink font-bold text-gray-400">
                            {backup}
                        </h2>
                ))}
                </div>
            </div>
            </div>
    </section>

)
}

export default TeckStack