/// Fetch Airport Transportation Data ///
function _fetchAirportTransferData() {
    try {
        //// DUMMY RESPONSE FOR TESTING //////

        const response = {
            data: [
                {
                    pageId: 1,
                    pageCategory: "AIRPORT_TRANSPORTATION",
                    pageTitle: "Airport Transportation",
                    seoDescription: "Book an Airport Transportation, Car, Sedan, SUV, and Van service for airport transfers to and from San Francisco (SFO), Oakland (OAK), San Jose (SJC), and other major airports...",
                    seoFlyer: "service-2.jpg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                },
                {
                    pageId: 2,
                    pageCategory: "AIRPORT_TRANSPORTATION",
                    pageTitle: "Corporate Transportation Black Car Services",
                    seoDescription: "Book a Corporate and Private Jet Aviation FBO Black Car Transportation Service for corporate business travelers, executives, and private aviation passengers.",
                    seoFlyer: "service-1.jpg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                }
            ]
        };

        //// END DUMMY RESPONSE //////
        _initFetchAirportTransportationData(response.data);

        /*
        //// CALL ENDPOINT //////
        _callFetchEndPoints({
            url: `admin/pages/fetch-page?pageCategory=AIRPORT_TRANSPORTATION`,
            accessKey: true,
        })
        .then((response) => {
            _initFetchAirportTransportationData(response.data);
        })
        .catch((error) => {
            _staffValidationCheck(error.response);
            console.error("Error:", error);
            if (error.status == 0) {
                _showEmptyState({
                    container: "airportTransportationPageContent",
                    message: "Check your internet connection and try again",
                    paginationContainer: "airportTransportationContentPaginationControls",
                });
                _callAjaxError(() => _fetchAirportTransportationData(), error.message);
            } else {
                _showEmptyState({
                    container: "airportTransportationPageContent",
                    message: error.message,
                    button: `
                        <button class="btn" title="ADD NEW AIRPORT TRANSPORTATION" onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'AIRPORT_TRANSPORTATION', url: portalMiddleWareUrl});">
                            <i class="bi-plus-square"></i> ADD NEW AIRPORT TRANSPORTATION
                        </button>
                    `,
                    paginationContainer: "airportTransportationContentPaginationControls",
                });
            }
        });
        */

    } catch (error) {
        console.error("Error:", error);
        _callCatchError(() => _fetchAirportTransferData());
    }
}

/// Render Airport Transportation Data ///
function _renderAirportTransportationData(data) {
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
                        <button class="btn" title="EDIT AIRPORT TRANSPORTATION"
                            onclick="">
                            <i class="bi-pencil-square"></i> EDIT SERVICE
                        </button>

                        <button class="btn del-btn" title="DELETE AIRPORT TRANSPORTATION"
                            onclick="">
                            <i class="bi bi-trash3"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

//// Initialize Airport Transportation Data Pagination ////
function _initFetchAirportTransportationData(data) {
    const paginator = new Paginator(
        data,
        _renderAirportTransportationData,
        "airportTransferContentPaginationControls",
        "airportTransferPageContent",
        10
    );

    __paginatorHandlers["airportTransferContentPaginationControls"] = paginator;
    paginator.renderPage();
}

//// Filter Airport Transportation Data ////
function _filtersAirportTransportation(value) {
    $("#airportTransportationPageContent .fleet-div").each(function () {
        var text = $(this).text();
        text.toLowerCase().indexOf(value.toLowerCase()) > -1
            ? $(this).show()
            : $(this).hide();
    });
}