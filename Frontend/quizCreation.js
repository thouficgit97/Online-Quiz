function createQuestion()
{
    let quizQuestions = document.getElementById("quiz-questions");
    quizQuestions.append(document.createElement("hr"));
    let question = document.createElement("div");
    question.className = "question";

    let questionText = document.createElement("input");
    let questionError = document.createElement("span");
    questionError.style.display = "none";
    let allowMultiple = document.createElement("input");
    allowMultiple.type = "checkbox";
    allowMultiple.onchange = () =>
        changeOptionType(question, allowMultiple.checked);

    let allowMultipleLabel = document.createElement("label");
    allowMultipleLabel.innerHTML = "Allow Multiple Answers";

    question.appendChild(questionText);

    question.appendChild(document.createElement("br"));
    question.appendChild(questionError);
    question.appendChild(allowMultiple);
    question.appendChild(allowMultipleLabel);

    question.appendChild(document.createElement("br"));

    let optionButton = document.createElement("button");
    optionButton.innerHTML = "Add option";
    optionButton.onclick = () =>
        createOption(question, allowMultiple.checked);

    question.appendChild(optionButton);

    quizQuestions.appendChild(question);
}

function createOption(question, checked) {
    let option = document.createElement("div");
    option.className = "option";

    let inputType = document.createElement("input");
    inputType.type = checked ? "checkbox" : "radio";

    if (!checked) {
        inputType.name = "selectionGroup";
    }

    let optionText = document.createElement("input");
    optionText.type = "text";

    option.appendChild(inputType);
    option.appendChild(optionText);

    question.appendChild(option);
}

function changeOptionType(question, checked) {

    let options = question.querySelectorAll(".option input[type='checkbox'], .option input[type='radio']");

    console.log("Options found:", options.length);
    console.log("Allow multiple:", checked);

    options.forEach(input => {

        input.type = checked ? "checkbox" : "radio";

        if (!checked) {
            input.name = "selectionGroup";
        } else {
            input.removeAttribute("name");
        }

        console.log("Changed input type to:", input.type);
    });
}

function createQuiz() {
    validateQuiz();
    prepareQuiz();
}

function validateQuiz()
{
    let questions = document.getElementsByClassName("question");
    let quizTitle = document.getElementById("quiz-title-error");
    if (quizTitle.innerHTML.trim() === "")
    {
        quizTitle.innerHTML = "*quiz title is required!";
        quizTitle.style.display = "block";
    }
    for (let it = 0; it < questions.length; it++) {
        let questionInput = questions[it].querySelector("input");
        let questionError = questions[it].querySelector("span");
        let options = questions[it].getElementsByClassName("option");
        let questionErrorPresent = false;
        if (questionInput.value.trim() === "") {
            questionError.innerHTML = "*Question is required";
            questionError.style.display = "block";
            questionErrorPresent = true;
        }
        else
        {
            questionError.style.display = "none";
            questionErrorPresent = false;
        }
        if (!questionErrorPresent && options.length == 0) {
            questionError.innerHTML = "*question must have options";
            questionError.style.display = "block";
        }
        else if (options.length > 0)
        {
            let markedAnswerCount = 0;
            let emptyOptionFound = false;
            let errors = [];

            Array.from(options).forEach(option => {

                let input = option.querySelector('input[type="text"]');
                let checkbox = option.querySelector('input[type="checkbox"]');

                if (!input || input.value.trim() === "")
                {
                    emptyOptionFound = true;
                }

                if (checkbox && checkbox.checked)
                {
                    markedAnswerCount++;
                }
            });

            if (emptyOptionFound)
            {
                errors.push("Options should not be empty");
            }

            if (markedAnswerCount === 0)
            {
                errors.push("At least 1 option should be marked as answer");
            }

            questionError.innerHTML = errors.join(", ");
            questionError.style.display = errors.length > 0 ? "block" : "none";

        }
    }
}


function prepareQuiz()
{

}