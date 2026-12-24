

//// create and update faq ///
function _createAndUpdatefaq() {
	try {
		tinyMCE.triggerSave();

		////////get all needed values////////////
		let issueCount = 0;
		const categoryId = $('#categoryId').val().trim();
		const faqQuestion = $('#faqQuestion').val().trim();
		const faqAnswer = $('#faqAnswer').val().trim();
        const statusId = $('#statusId').val().trim();
		
		///// empty field validation//////////
		issueCount += _validateEmptyValue("categoryId", "FAQ CATEGORY");
		issueCount += _validateEmptyValue("faqQuestion", "FAQ QUESTION");
		issueCount += _validateEmptyValue("statusId", "STATUS");

		$("#faqAnswer").removeClass("issue");
  		$("#issue_faqAnswer").html("");

		if (!faqAnswer) {
			$("#faqAnswer").addClass("issue");
			$("#issue_faqAnswer").html("FAQ ANSWER REQUIRED");
			issueCount++;
		}

		if (issueCount > 0) return;

		// Gather form data //
		const formData = {
			categoryId,
			faqQuestion,
			faqAnswer,
            statusId,
		};

		////// confirm action////
		_showCustomConfirm({
		callback: () => {
			_saveFaqCallback(formData);
		},
			title: "Are you sure?",
			message: 'Are you sure you want to save? This action is irreversible.',
			alertType: "warning",
			falseActionBtn: true,
		});
	} catch (error) {
		console.error("Error:", error);
		_callCatchError(() => _createAndUpdatefaq());
	}
}

function _saveFaqCallback(formData) {
    let useEachFaqSession = JSON.parse(sessionStorage.getItem("useEachFaqSession"));
	///// get btn text/////
	const btnText = $("#submitBtn").html();
	_btnDisable("submitBtn", btnText, true);

    let callUrl= useEachFaqSession?.faqId ? `admin/faq/update-faq?faqId=${useEachFaqSession?.faqId}` : `admin/faq/create-faq`;

	//// call endpoint //////
	_callRawEndPoints({
		url: callUrl,
		formData,
		accessKey: true,
	})
    .then((response) => {
		_showCustomConfirm({
			callback: () => {
				_alertClose();
				_getActivePage({page:'faqPage', divid:'faqPage'});
			},
			title: 'Success!',
			message: response.message,
			alertType: 'success',
			trueActionBtnText: 'OK, Thanks.',
		});
		_btnDisable("submitBtn", btnText, false);
    })
    .catch((error) => {
		_staffValidationCheck(error.response);
		console.error("Error:", error);
		if (error.status==0) {
			_callAjaxError(() => _saveFaqCallback(formData), error.message); // retry if needed
			_btnDisable("submitBtn", btnText, false);
		} else {
			_actionAlert(error.message, false);
			_btnDisable("submitBtn", btnText, false);
		}
    });
}

//// Fetch FAQ Data ////
function _fetchFaqData() {
    try {
        //// DUMMY RESPONSE FOR TESTING //////

        const response = {
            data: [
                {
                    faqId: "FAQ001",
                    faqQuestion: "How do I make a reservation?",
                    faqAnswer: "Reservation can be made by calling (1-800) 658-5679 or by clicking on BOOK A RIDE for an online reservation.",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    }
                },
                {
                    faqId: "FAQ002",
                    faqQuestion: "How far in advance are you required to make a booking?",
                    faqAnswer: "We offer both corporate and personal accounts. A credit card authorization form will be emailed, and ID validation and other documentation must be returned along with the signed and completed CC authorization form. Major corporate accounts may qualify for billing terms, subject to review and approval. Click Account Sign-up to open one",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    }
                },
                {
                    faqId: "FAQ003",
                    faqQuestion: "When do we send the driver info?",
                    faqAnswer: "The driver information will be sent out together with the 6-hour and 3-hour notifications via email.",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    }
                },
                {
                    faqId: "FAQ004",
                    faqQuestion: "How can I obtain a receipt for my charges?",
                    faqAnswer: "Our billing system will automatically email you a receipt once your credit card is authorized and charged. For corporate and personal accounts customers, you have access to all your invoices, and can be retrieved at any time.",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    }
                }
            ]
        };

        //// END DUMMY RESPONSE //////
        _initFetchFaqData(response.data);

        /*
        //// CALL ENDPOINT //////
        _callFetchEndPoints({
            url: `admin/faq/fetch-faq`,
            accessKey: true,
        })
        .then((response) => {
            _initFetchFaqData(response.data);
        })
        .catch((error) => {
            _staffValidationCheck(error.response);
            console.error("Error:", error);
            if (error.status == 0) {
                _showFalseNotification({
                    container: "faqPageContent",
                    message: "Check your internet connection and try again",
                });

                _callAjaxError(() => _fetchFaqData(), error.message);
            } else {
                _showEmptyState({
                    container: "faqPageContent",
                    message: error.message,
                    button: `
                        <button class="btn" title="ADD NEW FAQ" onclick="sessionStorage.removeItem('useEachFaqSession'); _getForm({page: 'faqReg', url: portalMiddleWareUrl});">
                            <i class="bi-plus-square"></i> ADD NEW FAQ
                        </button>
                    `,
                });
            }
        });
        */

    } catch (error) {
        console.error("Error:", error);
        _callCatchError(() => _fetchFaqData());
    }
}

//// Init FAQ Data ////
function _initFetchFaqData(data, start = 0) {
    const content = data.map((item, index) => {
        return `
            <div class="faq-back-div">
                <div class="title-div ${item.statusData?.statusName === 'SUSPEND' ? 'SUSPEND' : ""}">
                    <div class="num">${start + index + 1}</div>
                    <button class="btn" onClick="_fetchEachFaq('${item.faqId}');">
                        <i class="bi-pencil-square"></i> 
                        <span>${item.faqQuestion}</span>
                    </button>
                </div>
                <div class="answer-div">${item.faqAnswer}</div>
            </div>
        `;
    }).join("");

    $('#faqPageContent').html(content);
}

//// fetch each faq data ///
function _fetchEachFaq(faqId) {
    $("#get-form-more-div").css({'display': 'flex','justify-content': 'center','align-items': 'center'}) .fadeIn(500);
	try {
		//// call endpoint //////
		_callFetchEndPoints({
			url: `admin/faq/fetch-faq?faqId=${faqId}`,
			accessKey: true,
		})
		.then((response) => {
			sessionStorage.setItem("useEachFaqSession", JSON.stringify(response?.data[0]));
			_getForm({page: 'faqReg', url: portalMiddleWareUrl});
		})
		.catch((error) => {
			_staffValidationCheck(error.response);
			_alertClose();
			console.error("Error:", error);
			_callAjaxError(() => _fetchEachFaq(faqId), error.message); // retry if needed
		});
	} catch (error) {
		_alertClose();
		console.error("Error:", error);
		_callCatchError(() => _fetchEachFaq(faqId));
  	}
}

function _filtersFaq(value) {
  $("#faqPageContent .faq-back-div").each(function () {
    var text = $(this).text();
    text.toLowerCase().indexOf(value.toLowerCase()) > -1
      ? $(this).show()
      : $(this).hide();
  });
}