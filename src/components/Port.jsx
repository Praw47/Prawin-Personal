import React, { useEffect, useState } from 'react'
import html2canvas from "html2canvas";
import { useRef } from "react";
import {
  LineChart, Line,
  BarChart, Bar,
  XAxis, YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import '../sass/port.scss'

const navigations = [
    { nav: "Home", navIco:"fa-solid fa-house", link: "#" },
    { nav: "Category", navIco:"fa-solid fa-bars", link: "#" },
    // { nav: "Cart", navIco:"fa-solid fa-cart-shopping", link: "#" },
    // { nav: "Brands", navIco:"fa-solid fa-globe", link: "#" },
    { nav: "SignIn", navIco:"fa-solid fa-arrow-right-to-bracket", link: "#" },
    { nav: "About", navIco:"fa-solid fa-question", link: "#" }
]
const skills = [
    {code:'HTML',icon: "fa-brands fa-html5"},
    {code:'CSS',icon: "fa-brands fa-css3"},
    {code:'JS',icon: "fa-brands fa-js"},
    {code:'SASS',icon: "fa-brands fa-sass"},
    {code:'REACT',icon: "fa-brands fa-react"},
    {code:'PYTHON',icon: "fa-brands fa-python"},
    {code:'DJANGO',icon: "fa-solid fa-cubes"},
    {code:'MYSQL',icon: "fa-solid fa-database"},
    {code:'REST API',icon: "fa-solid fa-plug"},
]

const openWhatsApp = () => {
  const phone = "918189859089";
  const message = "Hello, I need more details";
  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
};

const skillsCat = [
    { skil: "Web Developer" },
    { skil: "Full-stack web developer" },
    { skil: "Front-end developer" },
    { skil: "DJANGO+REACT developer" },
    { skil: "Game developer" }
]

const projectsCat = [
    { skil: "E-Commerce websites" },
    { skil: "Music app" },
    { skil: "3d-viewer app" },
    { skil: "3d Models" }
]

const threeDCat = [
    { skil: "Game developement" },
    { skil: "3d Characters" },
    { skil: "3d animations" },
    { skil: "3d Models" }
]

const graphSetsCatgorySkills = [
    { lang: 'HTML', per: '95%' },
    { lang: 'CSS', per: '95%' },
    { lang: 'JS', per: '95%' },
    { lang: 'SASS', per: '95%' },
    { lang: 'REACT', per: '95%' },
    { lang: 'DJANGO', per: '95%' },
    { lang: 'MYSQL', per: '95%' }
]

export const Port = () => {
    const [width, getWidth] = useState(window.innerWidth);
    const [navHide, getNavHide] = useState(true);
    const [mainContent, getMainContent] = useState(false); // false
    const [signIn, getSignIn] = useState(false);
    const [signUp, getSignUp] = useState(false);
    const [sign, getSign] = useState(false);
    const [category, getCategory] = useState(false);
    const [aiAssist, setAiAssist] = useState(false);
    const [inpAiGet, setInpAiGet] = useState("");
    const [aireply, setAiReply] = useState("");
    const [aboutPage, setAboutPage] = useState(false)

useEffect(()=>{
    const handleWidth = () => getWidth(window.innerWidth)
    window.addEventListener("resize",handleWidth)
    return () => window.removeEventListener("resize",handleWidth)
},[])

const handleNavClick = (e, nav) => {
  e.preventDefault();

  switch (nav.nav) {
    case "Home":
      getMainContent(false);
      getSignIn(false);
      getSignUp(false);
      getSign(false);
      getCategory(false);
      setAiAssist(false);
      break;

    case "SignIn":
      getMainContent(true);
      getSignIn(true);
      getSignUp(false);
      getSign(true);
      getCategory(false);
      setAiAssist(false);
      break;

    case "Category":
      getMainContent(true);
      getSignIn(false);
      getSignUp(false);
      getSign(false);
      getCategory(true);
      setAiAssist(false);
      break;

    case "About":
      getMainContent(true);
      getSignIn(false);
      getSignUp(false);
      getSign(false);
      getCategory(false);
      setAiAssist(false);
      setAboutPage(true);
      break;

    default:
      break;
  }
};

const graphRef = useRef(null);

const downloadGraph = async () => {
  if (!graphRef.current) return;

  const canvas = await html2canvas(graphRef.current, {
    backgroundColor: "#ccc",   // match your dark UI
    scale: 2,                  // high quality
    useCORS: true
  });

  const link = document.createElement("a");
  link.download = "skills-graph.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};

const aiQuest = inpAiGet.toLowerCase().trim();

async function aiAnswer() {
  if (!inpAiGet.trim()) return;

  setAiReply("AI is thinking... 🤖");

  try {
    const reply = await askAI(inpAiGet);
    setAiReply(reply);
  } catch (err) {
    setAiReply("AI error 😥 Check API key or internet");
  }

  setInpAiGet("");   // clear input after send
}


async function askAI(userMessage) {
  const API_KEY = "AIzaSyD-4UAvJwzXjNHIWoI42m4JDiJa5JXsLd4";   // your current key

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: userMessage }]
            }
          ]
        })
      }
    );

    const data = await res.json();

    if (!data.candidates) {
      console.log(data);
      return "Gemini blocked the request 😥";
    }

    return data.candidates[0].content.parts[0].text;
  } catch (e) {
    return "Network error 😥";
  }
}

const salesData = [
  { lang: "HTML5", Percentage: 95 },
  { lang: "CSS3", Percentage: 95 },
  { lang: "JS", Percentage: 95 },
  { lang: "REACT", Percentage: 95 },
  { lang: "DJANGO", Percentage: 95 },
];


  return (
    <>
        <div className="navContainer">
            <nav style={{ display: width < 700 ? "none" : "flex" }} >
                <h1>Prawin</h1>
            </nav>
            <nav style={{ display: navHide ? "flex" : "none" }} >
                <ul>
                    {
                        navigations.map((nav,index)=>(
                            <li
                             style={{
                                padding: width < 700 ? "0 7px" : "0 10px"
                             }} 
                             key={index}>
                                {
                                    width < 700 ?
                                    <a
                                     onClick={(e) => handleNavClick(e, nav)}
                                     href={nav.link} style={{ fontSize: "16px" }} className={nav.navIco} >
                                        <span>{nav.nav}</span>
                                    </a>
                                      : 
                                    <a 
                                     onClick={(e) => handleNavClick(e, nav)}
                                     href={nav.link}>{nav.nav}</a>
                                }
                            </li>
                        ))
                    }
                </ul>
            </nav>
            <nav style={{ display: navHide ? "none" : "flex" }} >
                <input type="text" placeholder='Search Here' />
                <button className='clsbtnSRCH'>
                    <i className='fa-solid fa-magnifying-glass'></i>
                </button>
            </nav>
            <nav>
                <button
                    className='btnSRCH'
                    onClick={() => getNavHide(prev => !prev)} 
                 >
                    {
                     width < 700 ?
                        navHide ? <i className='fa-solid fa-magnifying-glass'></i> :
                        <i className="fa-solid fa-x"></i>
                        :
                        navHide ? "Search" : "Cancel" 
                    }
                </button>
            </nav>
        </div>
        <div className="mainContent" style={{ display: mainContent ? "none" : "flex" }} >
            <div className="topSide">
                <div className="profile">
                    <img src="/images/prawincut.jpg" alt="" />
                    <h2 style={{ fontSize: width < 700 ? '30px' : '' }} >Prawin
                          <span>Murugesan</span>
                    </h2>
                </div>
            </div>
            <div className="botSide">
                <div className="leftDET">
                    <h1 style={{ fontSize: width < 700 ? '25px' : '40px' }} >Web Enthusiast</h1>
                    <h3 style={{ fontSize: width < 700 ? '15px' : '' }} >REACT + DJANGO DEVELOPER </h3>
                    <p style={{ fontSize: width < 700 ? '10px' : '' }} >Pretty Gamer long time coder</p>
                    <button  onClick={openWhatsApp} >
                        Contact me
                        <i className="fa-solid fa-right-long"></i>
                    </button>
                </div>
                <div className="righDET">
                    <div className="skillSets">
                        <div className="skills">
                        {
                            skills.map((skill,index)=>(
                                width < 700 ? 
                                <button style={{ width: '30px', animationDelay: `${index * 0.5}s` }} key={index}><i className={skill.icon} ></i></button> :
                                <button key={index} style={{ animationDelay: `${index * 0.15}s` }} > <span>+</span> {skill.code}</button>
                            ))
                            // skills.map((skill,i)=>(
                            //     <button key={i} style={{ animationDelay: `${i * 0.15}s` }} >
                            //         {skill}
                            //     </button>
                            // ))
                        }
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="signInPage" style={{ display: sign ? 'flex' : 'none' }} >
            <div className="signContainer"
             style={{ display: signIn ? 'flex' : 'none', width: width<700 ? "70vw" : "30vw"
              }} >
                <div className="head">
                    <h2>Sign In</h2>
                </div>
                <div className="getnameProof">
                    <input type="text" placeholder='Enter Your Name' />
                </div>
                <div className="getpassProof">
                    <input type="password" placeholder='Enter Your Password' />
                </div>
                <div className="getLinkSignUp">
                    <a onClick={()=>getSignUp(true) & getSignIn(false) } >Create new Account</a>
                </div>
                <div className="buttonSets">
                    <button type='button'
                      onClick={
                        (e)=>
                            getSignIn(false) &
                            getSignUp(false) &
                            getMainContent(false) 
                      }
                     >Cancel</button>
                    <button type='reset' >Submit</button>
                </div>
            </div>
            <div className="signUpContainer"
             style={{ display: signUp ? 'flex' : 'none', width: width<700 ? "70vw" : "30vw"
             }} >
                <div className="head">
                    <h2>Sign Up</h2>
                </div>
                <div className="getnameProof">
                    <input type="text" placeholder='Create Username' />
                </div>
                <div className="getpassProof">
                    <input type="password" placeholder='Create Password' />
                </div>
                <div className="getLinkSignUp">
                    <a href="#" onClick={()=>getSignUp(false) & getSignIn(true) } >Already Have account Sign in!</a>
                </div>
                <div className="buttonSets">
                    <button type='button'
                      onClick={
                        (e)=>
                            getSignIn(false) &
                            getSignUp(false) &
                            getMainContent(false) 
                      }
                     >Cancel</button>
                    <button type='reset' >Create</button>
                </div>
            </div>
        </div>
        <div className="categoryPage" style={{ display: category ? 'flex' : 'none' }} >
            <div className="leftCat">
                <div className="selectCat">
                    <select>
                        <option value="Skills">Skills</option>
                        {
                            skillsCat.map((i,index)=>(
                                <option value={i.skil} key={index} >{i.skil}</option>
                            ))
                        }
                    </select>
                    <select>
                        <option value="Projects">Projects</option>
                        {
                            projectsCat.map((i,index)=>(
                                <option value={i.skil} key={index} >{i.skil}</option>
                            ))
                        }
                    </select>
                    <select>
                        <option value="3D">3D</option>
                        {
                            threeDCat.map((i,index)=>(
                                <option value={i.skil} key={index} >{i.skil}</option>
                            ))
                        }
                    </select>
                    <button onClick={downloadGraph} className="downloadBtn">
                        {
                            width < 700 ?
                            <i class="fa-solid fa-file-arrow-down"></i> :
                            "Download Graph"
                        }
                    </button>

                </div>
            </div>
            <div className="righCat" ref={graphRef}>
                <div className="graphCat">
                    <ResponsiveContainer width="90%" height={700}>
                        <BarChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="lang" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip formatter={(value) => `${value}%`} />
                        <Legend />

                        <Bar dataKey="Percentage" fill="#00f7ff" />
                        <Line type="monotone" dataKey="Lang" stroke="#00ff88" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
        <div className="chatBOT"
            onClick={ 
                (e)=> 
                    setAiAssist(true) &
                    getMainContent(true) &
                    getSign(false) &
                    getSignUp(false) &
                    getCategory(false)
            }
            style={{
                top: width < 700 ? "12%" : "85%"
            }}
        >
            <h1>AI</h1>
        </div>
        <div className="chatBOTDetails"
            style={{ 
                display: aiAssist ? "flex" : "none",
             }}
        >
            <div className="chatBOX"
                style={{
                    width: width < 700 ? "70vw" : "40vw"
                }}
            >
                <div className="headChat">
                    <h2
                        style={{ fontSize: width < 700 ? "18px" : "35px" }}
                    >AI Assistance</h2>
                    <button
                        onClick={
                            (e)=> 
                            setAiAssist(false) &
                            getMainContent(false) &
                            getSign(false) &
                            getSignUp(false) &
                            getCategory(false)  
                        }
                    >X</button>
                </div>
                <div className="messageChat">
                    <p>Lorem ipsum dolor sit amet.</p>
                    { aireply && <h6>{aireply}</h6> }
                </div>
                <div className="btnChatBox">
                    <input type="text"
                     placeholder='Happy to hear say!...'
                     style={{
                        width: width<700 ? "65%" : "70%"
                     }}
                     value={inpAiGet}
                     onChange={(e)=>setInpAiGet(e.target.value)}
                      />
                    <button
                        style={{ 
                            width: width < 700 ? "15%" : "10%"
                        }}
                        onClick={aiAnswer}
                    ><i className="fa-solid fa-feather"></i></button>
                </div>
            </div>
        </div>
        <section className="about-wrapper"
            style={{ display: aboutPage ? "flex" : "none" }}
        >
      <div className="about-glass">
        
        <div className="about-left">
          <h1>About Me</h1>
          <p className="about-sub">
            I am <span>Prawin</span>, a Full Stack Developer & Creative UI Engineer
          </p>

          <p className="about-text">
            I build futuristic, high-performance web and mobile applications using 
            modern technologies like React, Firebase, NodeJS and 3D UI frameworks.  
            My focus is to combine <b>design + performance + user experience</b> into 
            one powerful product.
          </p>

          <p className="about-text">
            I specialize in creating dashboards, business systems, PWAs, APKs, 
            ecommerce platforms, and advanced animated UI experiences.  
            My goal is to create applications that feel <b>alive</b>.
          </p>

          <div className="about-stats">
            <div>
              <h2>50+</h2>
              <p>Projects</p>
            </div>
            <div>
              <h2>5+</h2>
              <p>Years Experience</p>
            </div>
            <div>
              <h2>100%</h2>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="skill-card">
            <h3>Frontend</h3>
            <p>React, Vite, Tailwind, ThreeJS, GSAP</p>
          </div>
          <div className="skill-card">
            <h3>Backend</h3>
            <p>NodeJS, Firebase, Express, MySQL</p>
          </div>
          <div className="skill-card">
            <h3>Mobile & PWA</h3>
            <p>Capacitor, APK, PWA Builder</p>
          </div>
          <div className="skill-card">
            <h3>Design</h3>
            <p>Figma, UI/UX, Motion Effects</p>
          </div>
        </div>

      </div>
    </section>
    </>
  )
}
