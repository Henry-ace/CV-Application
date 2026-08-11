import { useState, useEffect } from "react"
import PersonalDetailsForm from "./components/SideBar/PersonalDetailsForm";
import EducationSection from "./components/SideBar/EducationSection";
import ResumePreview  from "./components/Preview/ResumePreview";
import ExperienceSection from "./components/SideBar/ExperienceSection";





let initialData = {
  name: "henry onoja",
  email: "honoja@gmail.com",
  phoneNumber: "090141459",
  address:"Abuja, Nigeria",
};


const initialEducation = [
  {
    school: `Bingham University`,
    degree: `Bsc Mass Communication`,
    startDate: `2018`,
    endDate: `2021`,
    location: `Nassarawa, Abuja`,
    id:crypto.randomUUID(),
    hidden: false
  }
]

const initialExperience = [
  {
    id: crypto.randomUUID(),
    hidden: false,
    company: `African Independent Television`,
    degree: `Journalist`,
    startDate: `2022`,
    endDate: `2023`,
    location: `Maitama, Abuja`
  }
]



const App = () => {
  
  const [cvData, setCvData] = useState(initialData);
  const [experience, setExperience] = useState(JSON.parse(localStorage.getItem("Experience")) || initialExperience);
  const [education, setEducation] = useState(JSON.parse(localStorage.getItem("Education")) || initialEducation);
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    localStorage.setItem("Education", JSON.stringify(education))
  }, [education])

  useEffect(() => {
    localStorage.setItem("Experience", JSON.stringify(experience))
  }, [experience])

  const [educationDraft, setEducationDraft] = useState({
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
    location: ""
  })

  const [experienceDraft, setExperienceDraft] = useState({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    location: "",
    discription: "",
  })

  const toggleVisibility = (id, setter) => {
  setter(prev =>
    prev.map(item =>
      item.id === id ? { ...item, hidden: !item.hidden } : item
    )
  )
}
  const deleteBtn = (id, setter) => {
    setter(prev => 
      prev.filter(item => 
        item.id !== id))
  }
    
    



  const handleChange = (e) => {
    const {name, value} = e.target;
    setCvData(prev => ({ ...prev, [name]: value}))
  }

  const handleEducationChange = (e) => {
    const {name, value} = e.target
    setEducationDraft(prev => ({...prev, [name]: value}))
  }

  const handleExperienceChange = (e) => {
    const {name, value} = e.target
    setExperienceDraft(prev => ({...prev, [name]: value}))
  }

  const addEducation = (obj) => {
    setEducation(prev => ([...prev, obj]))
  
  }

  const addExperience = (obj) => {
    setExperience(prev => ([...prev, obj]))
  
    
  }

  const toggleSection = (index) => {
    if(activeIndex === index) {
      setActiveIndex(null)
    } else {
      setActiveIndex(index)
    }
  }


  const clearField = () =>{
    localStorage.clear()
    setEducation([])
    setExperience([])
    setCvData({
      name: "",
      email: "",
      phoneNumber: "",
      address:"",
    })
  }


  const loadField = () => {
    setCvData(initialData)
    setEducation(initialEducation)
    setExperience(initialExperience)
  }

  return (
    <div className="app">


      {/* ---------- Sidebar ---------- */}
      <div className="sidebar">

        <div className="panel panel-actions">
          <button type="button" className="btn btn-clear" onClick={clearField}>&#128465;&#65039; Clear Resume</button>
          <button type="button" className="btn btn-load" onClick={loadField}>Load Example</button>
        </div>

        {/* ---------- Header accordion ---------- */}
        <PersonalDetailsForm  cvData={cvData} onChange={handleChange}/>

        {/* ---------- Education accordion ---------- */}
        <EducationSection education={education} handleEducationChange={handleEducationChange} addEducation={addEducation} setEducation={setEducation} setEducationDraft={setEducationDraft} educationDraft={educationDraft} isActive={activeIndex === 0} onShow={() => toggleSection(0)} toggleVisibility={toggleVisibility} deleteBtn={deleteBtn}/>
       
        {/* ---------- Experience accordion ---------- */}
        <ExperienceSection experience={experience} addExperience={addExperience} handleExperienceChange={handleExperienceChange} setExperienceDraft={setExperienceDraft} experienceDraft={experienceDraft} isActive={activeIndex === 1} onShow={() => toggleSection(1)} toggleVisibility={toggleVisibility} setExperience={setExperience} deleteBtn={deleteBtn}/>

      </div>

      {/* ---------- Resume preview ---------- */}
      <div className="preview-wrap">
        <ResumePreview  education={education} cvData={cvData} experience={experience} educationDraft={educationDraft} experienceDraft={experienceDraft} />
      </div>

    </div>
  )
}

export default App