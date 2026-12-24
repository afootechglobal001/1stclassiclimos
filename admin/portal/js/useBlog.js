/// Fetch Blog Data ///
function _fetchBlogData() {
    try {
        //// DUMMY RESPONSE FOR TESTING //////

        const response = {
            data: [
                {
                    pageId: 1,
                    pageCategory: "BLOG",
                    pageTitle: "Monterey Airport Limo and Black Car Service",
                    seoDescription: "Book airport transportation from Monterey to San Francisco International Airport (SFO), Oakland International Airport (OAK), Sacramento, and other destinations with professional chauffeurs and luxury sedans, SUVs, and limousines.",
                    seoFlyer: "monterey-airport-limo.jpeg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    categoryData: {
                        categoryId: "1",
                        categoryName: "SERVICE LOCATION"
                    },
                    pageView: "100"
                },
                {
                    pageId: 2,
                    pageCategory: "BLOG",
                    pageTitle: "24/7 Airport Pickup & Drop-off – Premium Chauffeured Service",
                    seoFlyer: "247-pickup-drop-off.jpeg",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    categoryData: {
                        categoryId: "1",
                        categoryName: "SERVICES"
                    },
                    pageView: "200"
                },
                {
                    pageId: 3,
                    pageCategory: "BLOG",
                    pageTitle: "Corporate Charter Bus Rental & Group Transport | Bay Area | 1st Classic",
                    seoFlyer: "corporate-chauffeur-services.webp",
                    updatedTime: "2026-08-10 10:30:00",
                    statusData: {
                        statusId: "1",
                        statusName: "ACTIVE"
                    },
                    categoryData: {
                        categoryId: "1",
                        categoryName: "SERVICES"
                    },
                    pageView: "200"
                }
            ]
        };

        //// END DUMMY RESPONSE //////
        _initFetchBlogData(response.data);

        /*
        //// CALL ENDPOINT //////
        _callFetchEndPoints({
            url: `admin/pages/fetch-page?pageCategory=BLOG`,
            accessKey: true,
        })
        .then((response) => {
            _initFetchBlogData(response.data);
        })
        .catch((error) => {
            _staffValidationCheck(error.response);
            console.error("Error:", error);
            if (error.status == 0) {
                _showEmptyState({
                    container: "blogPageContent",
                    message: "Check your internet connection and try again",
                    paginationContainer: "blogContentPaginationControls",
                });
                _callAjaxError(() => _fetchBlogData(), error.message);
            } else {
                _showEmptyState({
                    container: "blogPageContent",
                    message: error.message,
                    button: `
                        <button class="btn" title="ADD NEW BLOG" onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'BLOG', url: portalMiddleWareUrl});">
                            <i class="bi-plus-square"></i> ADD NEW BLOG
                        </button>
                    `,
                    paginationContainer: "blogContentPaginationControls",
                });
            }
        });
        */

    } catch (error) {
        console.error("Error:", error);
        _callCatchError(() => _fetchBlogData());
    }
}

/// Render Blog Data ///
function _renderBlogData(data) {
    return data.map((item) => `
        <div class="fleet-div">
            <div class="status-div ${item?.statusData?.statusName}">
                ${item?.statusData?.statusName}
            </div>

            <div class="img-div">
                <img src="${blogPixPath}/${item?.seoFlyer}?t=${new Date().getTime()}"
                    alt="${item?.pageTitle}" />
            </div>

            <div class="content-div">
                <div class="top-contents">
                    <div class="date-wrapper">
                        <div class="date">
                            <i class="bi bi-calendar-event"></i> UPDATED ON:
                            <span>${_fetchFormatDate(item?.updatedTime)}</span>
                        </div> 
                        | 
                        <div class="date">
                            <i class="bi bi-eye"></i> VIEW:
                            <span>${item?.pageView}</span>
                        </div>
                    </div>

                    <h2 title="${item?.pageTitle}">
                        ${item?.pageTitle}
                    </h2>
                </div>

                <div class="spec-wrapper resort-spec-wrapper">
                    <div class="spec-div package-deal-spec-div">
                            <div class="icon">
                                <i class="bi bi-tags"></i>
                            </div>
                        <div class="text">
                            <span class="title">Category</span>
                            <span>${item?.categoryData?.categoryName}</span>
                        </div>
                    </div>
                </div>

                <div class="bottom-div">
                    <div class="btn-div">
                        <button class="btn" title="EDIT BLOG"
                            onclick="">
                            <i class="bi-pencil-square"></i> EDIT BLOG
                        </button>

                        <button class="btn del-btn" title="DELETE BLOG"
                            onclick="">
                            <i class="bi bi-trash3"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

//// Initialize Blog Data Pagination ////
function _initFetchBlogData(data) {
    const paginator = new Paginator(
        data,
        _renderBlogData,
        "blogContentPaginationControls",
        "blogPageContent",
        10
    );

    __paginatorHandlers["blogContentPaginationControls"] = paginator;
    paginator.renderPage();
}

//// Filter Blog Data ////
function _filtersBlog(value) {
    $("#blogPageContent .fleet-div").each(function () {
        var text = $(this).text();
        text.toLowerCase().indexOf(value.toLowerCase()) > -1
            ? $(this).show()
            : $(this).hide();
    });
}