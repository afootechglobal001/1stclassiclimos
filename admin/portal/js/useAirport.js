/// Fetch Airports Data ///
function _fetchAirportsData() {
    try {
        //// DUMMY RESPONSE FOR TESTING //////

        const response = {
            data: [
                {
                    pageId: 1,
                    pageCategory: "AIRPORT",
                    pageTitle: "San Francisco International Airport (SFO)",
                    seoFlyer: "SFO-image.jpg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    website: "https://www.flysfo.com",
                },
                {
                    pageId: 2,
                    pageCategory: "AIRPORT",
                    pageTitle: "Oakland International Airport (OAK)",
                    seoFlyer: "flyoak_park.jpg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    website: "https://www.oaklandairport.com",
                },
                {
                    pageId: 3,
                    pageCategory: "AIRPORT",
                    pageTitle: "San Jose International Airport (SJC)",
                    seoFlyer: "sanjos.jpg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    website: "https://www.flysjc.com",
                },
                {
                    pageId: 4,
                    pageCategory: "AIRPORT",
                    pageTitle: "Sacramento International Airport (SMF)",
                    seoFlyer: "sacramento.jpeg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    website: "https://www.smfairport.com",
                }
            ]
        };

        //// END DUMMY RESPONSE //////
        _initFetchAirportsData(response.data);

        /*
        //// CALL ENDPOINT //////
        _callFetchEndPoints({
            url: `admin/pages/fetch-page?pageCategory=AIRPORT`,
            accessKey: true,
        })
        .then((response) => {
            _initFetchAirportsData(response.data);
        })
        .catch((error) => {
            _staffValidationCheck(error.response);
            console.error("Error:", error);
            if (error.status == 0) {
                _showEmptyState({
                    container: "airportsPageContent",
                    message: "Check your internet connection and try again",
                    paginationContainer: "airportsContentPaginationControls",
                });
                _callAjaxError(() => _fetchAirportsData(), error.message);
            } else {
                _showEmptyState({
                    container: "airportsPageContent",
                    message: error.message,
                    button: `
                        <button class="btn" title="ADD NEW AIRPORT" onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'AIRPORT', url: portalMiddleWareUrl});">
                            <i class="bi-plus-square"></i> ADD NEW AIRPORT
                        </button>
                    `,
                    paginationContainer: "airportsContentPaginationControls",
                });
            }
        });
        */

    } catch (error) {
        console.error("Error:", error);
        _callCatchError(() => _fetchAirportsData());
    }
}

/// Render Airports Data ///
function _renderAirportsData(data) {
    return data.map((item) => `
        <div class="fleet-div">
            <div class="status-div ${item?.statusData?.statusName}">
                ${item?.statusData?.statusName}
            </div>

            <div class="img-div">
                <img src="${airportsPixPath}/${item?.seoFlyer}?t=${new Date().getTime()}"
                    alt="${item?.pageTitle}" />
            </div>

            <div class="content-div">
                <div class="top-contents">
                    <div class="date">
                        UPDATED ON:
                        <span>${_fetchFormatDate(item?.updatedTime)}</span>
                    </div>

                    <h2 title="${item?.pageTitle}">
                        ${item?.pageTitle}
                    </h2>
                </div>

                <div class="spec-wrapper resort-spec-wrapper">
                    <div class="spec-div package-deal-spec-div">
                        <div class="icon">
                            <i class="bi bi-globe"></i>
                        </div>
                        <div class="text">
                            <span class="title">Website</span>
                            <span>${item?.website || "N/A"}</span>
                        </div>
                    </div>
                </div>

                <div class="bottom-div">
                    <div class="btn-div">
                        <button class="btn" title="EDIT AIRPORT"
                            onclick="">
                            <i class="bi-pencil-square"></i> EDIT AIRPORT
                        </button>

                        <a class="btn view-btn" title="VISIT WEBSITE"
                            href="${item?.website}" target="_blank" rel="noopener noreferrer">
                            <i class="bi bi-globe"></i> VISIT WEBSITE
                        </a>

                        <button class="btn del-btn" title="DELETE AIRPORT"
                            onclick="">
                            <i class="bi bi-trash3"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

//// Initialize Airports Data Pagination ////
function _initFetchAirportsData(data) {
    const paginator = new Paginator(
        data,
        _renderAirportsData,
        "airportsContentPaginationControls",
        "airportsPageContent",
        10
    );

    __paginatorHandlers["airportsContentPaginationControls"] = paginator;
    paginator.renderPage();
}

//// Filter Airports Data ////
function _filtersAirports(value) {
    $("#airportsPageContent .fleet-div").each(function () {
        var text = $(this).text();
        text.toLowerCase().indexOf(value.toLowerCase()) > -1
            ? $(this).show()
            : $(this).hide();
    });
}