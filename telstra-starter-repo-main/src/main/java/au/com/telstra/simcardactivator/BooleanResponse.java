package au.com.telstra.simcardactivator;

public class BooleanResponse {

    private Boolean success;

    public BooleanResponse() {
    }

    public BooleanResponse(Boolean success) {
        this.success = success;
    }

    public Boolean getSuccess() {
        return success;
    }

    public void setSuccess(Boolean success) {
        this.success = success;
    }
}
