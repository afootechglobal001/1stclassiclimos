/// Fetch Charter Services Data ///
function _fetchCharterServicesData() {
    try {
        //// DUMMY RESPONSE FOR TESTING //////

        const response = {
            data: [
                {
                    pageId: 1,
                    pageCategory: "CHARTER_SERVICES",
                    pageTitle: "Point to Point Transportation Limousine Car Service",
                    seoDescription: "Enjoy convenient point-to-point transportation with our professional limousine and black car services. Perfect for business meetings, personal trips, special events, and everyday travel.",
                    seoFlyer: "service-1.jpg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                },
                {
                    pageId: 2,
                    pageCategory: "CHARTER_SERVICES",
                    pageTitle: "Wedding Transportation Limousine Car Service",
                    seoDescription: "Enjoy reliable corporate charter transportation for business meetings, executive travel, corporate events, and company functions. Our professional chauffeurs provide comfortable and dependable transportation.",
                    seoFlyer: "service-2.jpg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                },
                {
                    pageId: 3,
                    pageCategory: "CHARTER_SERVICES",
                    pageTitle: "Concert Events Transportation Limousine Car Service",
                    seoDescription: "Book a private chauffeur by the hour for shopping trips, business appointments, sightseeing, and personal engagements. Enjoy flexible scheduling and convenient door-to-door transportation.",
                    seoFlyer: "service-3.jpg",
                    updatedTime: "2026-08-08 12:15:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                },
                {
                    pageId: 4,
                    pageCategory: "CHARTER_SERVICES",
                    pageTitle: "Sports Events Transportation Limousine Car Service",
                    seoDescription: "Make your special occasions memorable with luxury charter transportation for weddings, parties, celebrations, concerts, and other private events.",
                    seoFlyer: "service-3.jpg",
                    updatedTime: "2026-08-05 09:45:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                }
            ]
        };

        //// END DUMMY RESPONSE //////
        _initFetchCharterServicesData(response.data);

        /*
        //// CALL ENDPOINT //////
        _callFetchEndPoints({
            url: `admin/pages/fetch-page?pageCategory=CHARTER_SERVICES`,
            accessKey: true,
        })
        .then((response) => {
            _initFetchCharterServicesData(response.data);
        })
        .catch((error) => {
            _staffValidationCheck(error.response);
            console.error("Error:", error);
            if (error.status == 0) {
                _showEmptyState({
                    container: "charterServicesPageContent",
                    message: "Check your internet connection and try again",
                    paginationContainer: "charterServicesContentPaginationControls",
                });
                _callAjaxError(() => _fetchCharterServicesData(), error.message);
            } else {
                _showEmptyState({
                    container: "charterServicesPageContent",
                    message: error.message,
                    button: `
                        <button class="btn" title="ADD NEW CHARTER SERVICE" onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'CHARTER_SERVICES', url: portalMiddleWareUrl});">
                            <i class="bi-plus-square"></i> ADD NEW CHARTER SERVICE
                        </button>
                    `,
                    paginationContainer: "charterServicesContentPaginationControls",
                });
            }
        });
        */

    } catch (error) {
        console.error("Error:", error);
        _callCatchError(() => _fetchCharterServicesData());
    }
}

/// Render Charter Services Data ///
function _renderCharterServicesData(data) {
    return data.map((item) => `
        <div class="fleet-div">
            <div class="status-div ${item.statusData?.statusName}">
                ${item.statusData?.statusName}
            </div>

            <div class="img-div">
                <img src="${servicePixPath}/${item.seoFlyer}?t=${new Date().getTime()}"
                    alt="${item.pageTitle}" />
            </div>

            <div class="content-div">
                <div class="top-contents">
                    <div class="date">
                        UPDATED ON:
                        <span>${_fetchFormatDate(item.updatedTime)}</span>
                    </div>

                    <h2 title="${item.pageTitle}">
                        ${item.pageTitle}
                    </h2>

                    <p>
                        ${item?.seoDescription.substring(0, 120)}
                        ${item?.seoDescription.length > 120 ? "..." : ""}
                    </p>
                </div>

                <div class="bottom-div">
                    <div class="btn-div">
                        <button class="btn" title="EDIT CHARTER SERVICE"
                            onclick="">
                            <i class="bi-pencil-square"></i> EDIT SERVICE
                        </button>

                        <button class="btn del-btn" title="DELETE CHARTER SERVICE"
                            onclick="">
                            <i class="bi bi-trash3"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

//// Initialize Charter Services Data Pagination ////
function _initFetchCharterServicesData(data) {
    const paginator = new Paginator(
        data,
        _renderCharterServicesData,
        "charterServicesContentPaginationControls",
        "charterServicesPageContent",
        10
    );

    __paginatorHandlers["charterServicesContentPaginationControls"] = paginator;
    paginator.renderPage();
}

//// Filter Charter Services Data ////
function _filtersCharterServices(value) {
    $("#charterServicesPageContent .fleet-div").each(function () {
        var text = $(this).text();
        text.toLowerCase().indexOf(value.toLowerCase()) > -1
            ? $(this).show()
            : $(this).hide();
    });
}