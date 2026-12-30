import React, { useState } from 'react'
import './CourseContent.scss'
import { courseDurationFormatter } from '../../../utils/courseDurationFormatter';

const CourseContent = ({course}) => {
    const [expandedIndex, setExpandedIndex] = useState(0)
    const {hour: h, minute: m} = courseDurationFormatter(course?.courseContent)
  return (
    <div className="course-content">
        <h2>Course Content</h2>
        <p>
            <span>{course?.courseContent?.length} lectures</span>
            <span>
            {" "}
            • {h}h {m}m total length
            </span>
        </p>

        <div className="course-content__accordion">
            {course?.courseContent?.map((item, i) => {
            return (
                <details
                    className="course-content__item"
                    key={i}
                    open={expandedIndex === i}
                    onToggle={(event) => {
                        if (event.currentTarget.open) {
                            setExpandedIndex(i)
                        } else if (expandedIndex === i) {
                            setExpandedIndex(null)
                        }
                    }}
                >
                    <summary className="course-content__item-button">
                        <span style={{ textTransform: "capitalize", fontWeight: "bold" }}>
                            {item.lecture}
                        </span>
                        <span style={{float: 'right'}}>
                            {item.duration} minutes
                        </span>
                    </summary>
                    <div className="space-bw">
                    <p style={{padding: '8px 2rem'}}>{item.discussion}</p>
                    </div>
                </details>
            );
            })}
        </div>
    </div>
  )
}

export default CourseContent
