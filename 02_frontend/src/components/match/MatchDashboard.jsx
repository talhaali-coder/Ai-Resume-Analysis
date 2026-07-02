import { useState } from "react";

import "./MatchDashboard.css";

import JobDescriptionBox from "./JobDescriptionBox";

import ScoreCircle from "./ScoreCircle";

import SkillsList from "./SkillsList";

function MatchDashboard() {

    const [result,setResult]=useState(null);

    return(

        <div className="match-page">

            <h1>

                🎯 AI Job Matcher

            </h1>

            <JobDescriptionBox
                setResult={setResult}
            />

            {result && (

                <>

                    <ScoreCircle
                        score={result.match_score}
                    />

                    <div className="lists">

                        <SkillsList
                            title="Matched Skills"
                            items={result.matched_skills}
                            success
                        />

                        <SkillsList
                            title="Missing Skills"
                            items={result.missing_skills}
                        />

                    </div>

                </>

            )}

        </div>

    );

}

export default MatchDashboard;