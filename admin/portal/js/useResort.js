/// Fetch Resort Data ///
function _fetchResortData() {
    try {
        //// DUMMY RESPONSE FOR TESTING //////

        const response = {
            data: [
                {
                    pageId: 1,
                    pageCategory: "RESORT",
                    pageTitle: "Artesa Vineyards & Winery - Napa Valley",
                    seoFlyer: "artesa-winery.jpeg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    address: "1345 Henry Rd, Napa, CA 94559",
                    telephone: "(707) 224-1668",
                    website: "https://www.artesawinery.com",
                },
                {
                    pageId: 2,
                    pageCategory: "RESORT",
                    pageTitle: "Beaulieu Vineyard - Napa Valley",
                    seoFlyer: "beaulieu.jpeg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    address: "1960 St Helena Hwy, Rutherford, CA 94573",
                    telephone: "(707) 257-5749",
                    website: "https://www.bvwines.com",
                },
                {
                    pageId: 3,
                    pageCategory: "RESORT",
                    pageTitle: "Beringer Vineyards - Napa Valley",
                    seoFlyer: "beringer.jpeg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    address: "2000 Main St, St Helena, CA 94574",
                    telephone: "(707) 257-5771",
                    website: "https://www.beringer.com",
                }
            ]
        };

        //// END DUMMY RESPONSE //////

        _initFetchResortData(response.data);

        /*
        //// CALL ENDPOINT //////
        _callFetchEndPoints({
            url: `admin/pages/fetch-page?pageCategory=RESORT`,
            accessKey: true,
        })
        .then((response) => {
            _initFetchResortData(response.data);
        })
        .catch((error) => {
            _staffValidationCheck(error.response);
            console.error("Error:", error);
            if (error.status == 0) {
                _showEmptyState({
                    container: "resortPageContent",
                    message: "Check your internet connection and try again",
                    paginationContainer: "resortContentPaginationControls",
                });
                _callAjaxError(() => _fetchResortData(), error.message);
            } else {
                _showEmptyState({
                    container: "resortPageContent",
                    message: error.message,
                    button: `
                        <button class="btn" title="ADD NEW RESORT" onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'RESORT', url: portalMiddleWareUrl});">
                            <i class="bi-plus-square"></i> ADD NEW RESORT
                        </button>
                    `,
                    paginationContainer: "resortContentPaginationControls",
                });
            }
        });
        */

    } catch (error) {
        console.error("Error:", error);
        _callCatchError(() => _fetchResortData());
    }
}

/// Render Resort Data ///
function _renderResortData(data) {
    return data.map((item) => `
        <div class="fleet-div">
            <div class="status-div ${item?.statusData?.statusName}">
                ${item?.statusData?.statusName}
            </div>

            <div class="img-div">
                <img src="${resortPixPath}/${item?.seoFlyer}?t=${new Date().getTime()}"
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
                    <div class="spec-div package-deal-spec-div resort-spec-div">
                        <div class="icon">
                            <i class="bi bi-geo-alt"></i>
                        </div>
                        <div class="text">
                            <span class="title">Address</span>
                            <span>${item?.address}</span>
                        </div>
                    </div>

                    <div class="spec-div package-deal-spec-div">
                        <div class="icon">
                            <i class="bi bi-telephone"></i>
                        </div>
                        <div class="text">
                            <span class="title">Telephone</span>
                            <span>${item?.telephone}</span>
                        </div>
                    </div>

                    <div class="spec-div package-deal-spec-div">
                        <div class="icon">
                            <i class="bi bi-globe"></i>
                        </div>
                        <div class="text">
                            <span class="title">Website</span>
                            <span>${item?.website}</span>
                        </div>
                    </div>
                </div>

                <div class="bottom-div">
                    <div class="btn-div">
                        <button class="btn" title="EDIT RESORT"
                            onclick="">
                            <i class="bi-pencil-square"></i> EDIT RESORT
                        </button>

                        <a class="btn view-btn" title="VISIT WEBSITE"
                            href="${item?.website}" target="_blank" rel="noopener noreferrer">
                            <i class="bi bi-globe"></i> VISIT WEBSITE
                        </a>

                        <button class="btn del-btn" title="DELETE RESORT"
                            onclick="">
                            <i class="bi bi-trash3"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

//// Initialize Resort Data Pagination ////
function _initFetchResortData(data) {
    const paginator = new Paginator(
        data,
        _renderResortData,
        "resortContentPaginationControls",
        "resortPageContent",
        8
    );

    __paginatorHandlers["resortContentPaginationControls"] = paginator;
    paginator.renderPage();
}

//// Filter Resort Data ////
function _filtersResort(value) {
    $("#resortPageContent .fleet-div").each(function () {
        var text = $(this).text();
        text.toLowerCase().indexOf(value.toLowerCase()) > -1
            ? $(this).show()
            : $(this).hide();
    });
}