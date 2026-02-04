package com.example.telstra_starter_repo_actuator;

public class BooleanResponse {
    
    private Boolean success;

    public BooleanResponse(Boolean success)
    {
        this.success=success;
    }

    public Boolean getSuccess()
    {
        return this.success;
    }
}
