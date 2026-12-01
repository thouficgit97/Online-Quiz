function createQuestion()
{
    let quizQuestions = document.getElementById("quiz-questions");
    // quizQuestions.append(document.createElement("hr"));
    let question = document.createElement("div");
    question.className = "question";

    let questionText = document.createElement("input");
    let deleteButton = document.createElement("button");
    deleteButton.onclick = () => {
        deleteQuestion(quizQuestions,question);
    }
    deleteButton.textContent = "Delete";
    deleteButton.className = "question-delete-button";
    let questionError = document.createElement("span");
    questionError.style.display = "none";
    let allowMultiple = document.createElement("input");
    allowMultiple.type = "checkbox";
    allowMultiple.onchange = () =>
        changeOptionType(question, allowMultiple.checked);

    let allowMultipleLabel = document.createElement("label");
    allowMultipleLabel.innerHTML = "Allow Multiple Answers";

    question.appendChild(questionText);
    question.appendChild(deleteButton);
        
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

async function createQuiz() {
    let success = validateQuiz();
    let quiz = {};
    if (success) {
        quiz = prepareQuiz();
    
        let response = await fetch(`${API_BASE_URL}\api\quiz`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                quiz
            }),
            credentials: "include"
        })
    }
}

function validateQuiz()
{
    let validationPassed = true;
    let questions = document.getElementsByClassName("question");
    let quizTitle = document.getElementById("quiz-title-error");
    if (quizTitle.innerHTML.trim() === "")
    {
        quizTitle.innerHTML = "*quiz title is required!";
        quizTitle.style.display = "block";
        validationPassed = false;
    }
    for (let it = 0; it < questions.length; it++) {
        let questionInput = questions[it].querySelector("input");
        let questionError = questions[it].querySelector("span");
        let options = questions[it].getElementsByClassName("option");
        let questionErrorPresent = false;
        if (questionInput.value.trim() === "") {
            questionError.innerHTML = "*Question is required";
            questionError.style.display = "block";
            validationPassed = false;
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
            validationPassed = false;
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
                validationPassed = false;
            }

            if (markedAnswerCount === 0)
            {
                errors.push("At least 1 option should be marked as answer");
                validationPassed = false;
            }

            questionError.innerHTML = errors.join(", ");
            questionError.style.display = errors.length > 0 ? "block" : "none";
            return validationPassed;
        }
    }
}


function prepareQuiz()
{
    let quizQuestions = document.getElementById("quiz-questions");

    let quizdto = {};
    let questiondto = {};
    let optiondto = {};
    quizQuestions.forEach(question => {
        let questionOrder = 1;
        let options = question.getElementsByClassName("option");
        options.forEach(option => {
            let optionOrder = 1;
            let input = option.querySelector('input[type="text"]');
            let checkbox = option.querySelector('input[type="checkbox"]');

            optiondto["OptionText"] = input.value;
            optiondto["IsCorrect"] = checkbox.checked;
            optiondto["OptionOrder"] = optionOrder;
            optionOrder += 1;

        })
        questiondto["QuestionText"] = question.querySelector("input").value;
        questiondto["QuestionOrder"] = questionOrder;
        questionOrder += 1;
    })
    quizdto["Title"] = document.getElementById("quiz-creation-title").value;
    quizdto["Description"] = document.getElementById("quiz-creation-description").value;
    quizdto["Questions"] = questiondto;

    return quizdto;
}

function deleteQuestion(quizQuestions,question)
{
    quizQuestions.removeChild(question);
}
        
API_BASE_URL = "http://localhost:5002"