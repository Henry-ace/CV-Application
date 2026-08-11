







import ResumeHeader from "./ResumeHeader";
import EducationPreview from "./EducationPreview";
import ExperiencePreview from "./ExperiencePreview";



const ResumePreview = ({education, cvData, experience, educationDraft, experienceDraft}) => {
   return (
      <>
         <ResumeHeader cvData={cvData}  />

         <div className="resume-body">
            <EducationPreview educationDraft={educationDraft} education={education}  />
            <ExperiencePreview experience={experience} experienceDraft={experienceDraft} />
        </div>


      </>
   )
}

export default ResumePreview