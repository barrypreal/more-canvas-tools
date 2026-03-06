import { Discussion } from "~src/canvas/interfaces";
import {
    getAll, makeLastWeek, ParseSizes, getAllBatched, CanvasRequestOptions
} from "../canvas/settings";

const DISCUSSION_INFO_HTML = `
<div id="discussionInfo"></div>
<div style="width: 100%; height: 400px; overflow: auto">
    <ul id="discussion-info">
    </ul>
</div>
`;

//"#right-side-wrapper"

function populateDiscussionWidget(discussions: Discussion[]) {
    let rows = discussions.map((discussion: Discussion) => {
        return `<tr>
            <td>${discussion.author_name}</td>
        </tr>`;
    }).join("\n");

    let body = `<table class="table table-striped table-bordered table-condensed">
    <tr>
        <th>Student</th>
    </tr>
    ${rows}
    </table>`;

    $("#discussion-info").html(body);
}



export function loadDiscussionWidget() {
    $("#right-side-wrapper").append($(DISCUSSION_INFO_HTML));

    $.when(getAll($.get, "discussion_topics", {})).done(populateDiscussionWidget);
    
    //let body = 'test'

}


//$.when(getAll($.get, "discussion_topics", {})).done(createDiscussionWidget);


//const discussion: Discussion = await getFullSubmission(speedGraderInfo.assignmentId, studentId);